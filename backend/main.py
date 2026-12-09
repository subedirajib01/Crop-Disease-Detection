"""
PhytoDetect Backend — FastAPI + PyTorch

Serves the ResNet50 and/or MobileNetV3-Large leaf-disease classifiers (29 classes).

  GET  /          health check + which models are loaded
  GET  /models    loaded models and the default one
  GET  /classes   the 29 classes the models can predict
  POST /predict   leaf image -> disease, confidence, top-3 and agronomic advice
                  optional query param:  ?model=resnet50 | mobilenetv3
"""

from __future__ import annotations

import glob
import io
import json
import logging
import os
import time
from contextlib import asynccontextmanager
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from chat_service import router as chat_router

import torch
import torch.nn as nn
import torch.nn.functional as F
from fastapi import FastAPI, File, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image, ImageOps, UnidentifiedImageError
from pydantic import BaseModel, ConfigDict
from starlette.concurrency import run_in_threadpool
from torchvision import models, transforms

from disease_data import DISEASE_INFO

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("phytodetect")

BASE_DIR = Path(__file__).parent
MODELS_DIR = BASE_DIR / "models"
CLASS_NAMES_FILE = BASE_DIR / "class_names.json"

MAX_UPLOAD_BYTES = int(float(os.getenv("MAX_UPLOAD_MB", "10")) * 1024 * 1024)
LOW_CONFIDENCE_THRESHOLD = float(os.getenv("LOW_CONFIDENCE_THRESHOLD", "0.60"))
TOP_K = 3


# --------------------------------------------------------------------------- #
# Model registry
# --------------------------------------------------------------------------- #

@dataclass(frozen=True)
class ModelSpec:
    key: str            # value accepted by ?model=
    label: str          # human readable name returned to the app
    arch: str           # torchvision architecture
    env_var: str        # optional env var holding an explicit checkpoint path
    patterns: tuple     # glob patterns searched in backend/models/ then backend/


SPECS: dict[str, ModelSpec] = {
    "resnet50": ModelSpec(
        key="resnet50", label="ResNet50", arch="resnet50",
        env_var="RESNET50_CHECKPOINT",
        patterns=("resnet50*.pth", "*resnet*.pth"),
    ),
    "mobilenetv3": ModelSpec(
        key="mobilenetv3", label="MobileNetV3-Large", arch="mobilenet_v3_large",
        env_var="MOBILENETV3_CHECKPOINT",
        patterns=("mobilenetv3*.pth", "mobilenet_v3*.pth", "*mobilenet*.pth"),
    ),
}

ALIASES = {
    "resnet": "resnet50", "resnet50": "resnet50",
    "mobilenet": "mobilenetv3", "mobilenetv3": "mobilenetv3",
    "mobilenetv3large": "mobilenetv3", "mobilenetv3l": "mobilenetv3",
}
# Used when DEFAULT_MODEL is not set. ResNet50 is first because it is the one with
# a recorded test accuracy (98.37 %).
DEFAULT_PREFERENCE = ("resnet50", "mobilenetv3")


@dataclass
class LoadedModel:
    spec: ModelSpec
    net: nn.Module
    class_names: list[str]
    checkpoint: Path
    num_params: int


registry: dict[str, LoadedModel] = {}
runtime: dict[str, Any] = {"device": "cpu", "default": None}

# Must match training/evaluation in notebooks 04 and 05 (224x224, ImageNet normalisation).
TRANSFORM = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406],
                         std=[0.229, 0.224, 0.225]),
])


def normalise_key(value: str) -> str:
    return "".join(ch for ch in value.lower() if ch.isalnum())


def find_checkpoint(spec: ModelSpec) -> Path | None:
    explicit = os.getenv(spec.env_var)
    if explicit:
        path = Path(explicit).expanduser()
        return path if path.is_file() else None
    for folder in (MODELS_DIR, BASE_DIR):
        for pattern in spec.patterns:
            hits = sorted(glob.glob(str(folder / pattern)))
            if hits:
                return Path(hits[0])
    return None


def build_network(arch: str, num_classes: int) -> nn.Module:
    if arch == "resnet50":
        net = models.resnet50(weights=None)
        net.fc = nn.Linear(net.fc.in_features, num_classes)
    elif arch == "mobilenet_v3_large":
        net = models.mobilenet_v3_large(weights=None)
        net.classifier[-1] = nn.Linear(
            net.classifier[-1].in_features, num_classes)
    else:  # pragma: no cover
        raise ValueError(f"Unsupported architecture: {arch}")
    return net


def head_size(arch: str, state: dict) -> int | None:
    key = "fc.weight" if arch == "resnet50" else "classifier.3.weight"
    tensor = state.get(key)
    return int(tensor.shape[0]) if tensor is not None else None


def extract_state_dict(checkpoint: Any) -> dict:
    """Accepts {'model_state_dict': ...}, {'state_dict': ...} or a bare state dict."""
    if isinstance(checkpoint, dict):
        for key in ("model_state_dict", "state_dict", "model"):
            inner = checkpoint.get(key)
            if isinstance(inner, dict):
                checkpoint = inner
                break
        if checkpoint and all(isinstance(v, torch.Tensor) for v in checkpoint.values()):
            return {k.removeprefix("module."): v for k, v in checkpoint.items()}
    raise ValueError("Checkpoint does not contain a PyTorch state dict.")


def resolve_class_names(checkpoint: Any, num_classes: int) -> list[str]:
    names: list[str] | None = None
    if isinstance(checkpoint, dict):
        if isinstance(checkpoint.get("class_names"), list):
            names = list(checkpoint["class_names"])
        elif isinstance(checkpoint.get("class_to_idx"), dict):
            mapping = checkpoint["class_to_idx"]
            names = [name for name, _ in sorted(
                mapping.items(), key=lambda kv: kv[1])]
    if names is None and CLASS_NAMES_FILE.exists():
        names = json.loads(CLASS_NAMES_FILE.read_text(encoding="utf-8"))
    if names is None:
        raise ValueError(
            "No class names in the checkpoint and class_names.json is missing.")
    if len(names) != num_classes:
        raise ValueError(
            f"Model outputs {num_classes} classes but {len(names)} class names were found.")
    return names


def load_checkpoint_file(path: Path, device: str) -> Any:
    try:
        return torch.load(path, map_location=device, weights_only=True)
    except Exception:
        # Training checkpoints written by the notebooks can hold plain Python objects.
        # They are your own files, so falling back to the full unpickler is fine.
        log.warning(
            "%s: weights_only load failed, retrying with weights_only=False", path.name)
        return torch.load(path, map_location=device, weights_only=False)


def load_one(spec: ModelSpec, path: Path, device: str) -> LoadedModel:
    checkpoint = load_checkpoint_file(path, device)
    state = extract_state_dict(checkpoint)
    num_classes = (
        checkpoint.get("num_classes") if isinstance(checkpoint, dict) else None
    ) or head_size(spec.arch, state)
    if not num_classes:
        raise ValueError(
            "Could not determine the number of classes from the checkpoint.")
    class_names = resolve_class_names(checkpoint, int(num_classes))

    net = build_network(spec.arch, int(num_classes))
    net.load_state_dict(state)
    net.to(device).eval()
    params = sum(p.numel() for p in net.parameters())
    return LoadedModel(spec=spec, net=net, class_names=class_names, checkpoint=path, num_params=params)


def load_models() -> None:
    device = os.getenv("PHYTODETECT_DEVICE") or (
        "cuda" if torch.cuda.is_available() else "cpu")
    runtime["device"] = device
    registry.clear()

    for spec in SPECS.values():
        path = find_checkpoint(spec)
        if path is None:
            log.warning("%s: no checkpoint found (looked in %s and %s) - skipping",
                        spec.label, MODELS_DIR, BASE_DIR)
            continue
        started = time.time()
        try:
            registry[spec.key] = load_one(spec, path, device)
        except Exception as exc:  # keep the server up if one model is broken
            log.error("%s: failed to load %s - %s", spec.label, path.name, exc)
            continue
        loaded = registry[spec.key]
        log.info("%s loaded from %s (%d classes, %.1fM params, %.1fs, %s)",
                 spec.label, path.name, len(loaded.class_names),
                 loaded.num_params / 1e6, time.time() - started, device)

    if not registry:
        raise RuntimeError(
            "No model could be loaded. Put resnet50_feature_extraction.pth and/or a "
            f"MobileNetV3 checkpoint (e.g. mobilenetv3_large.pth) in {MODELS_DIR}"
        )

    wanted = ALIASES.get(normalise_key(os.getenv("DEFAULT_MODEL", "")))
    if wanted in registry:
        runtime["default"] = wanted
    else:
        if os.getenv("DEFAULT_MODEL"):
            log.warning(
                "DEFAULT_MODEL=%s is not available, falling back", os.getenv("DEFAULT_MODEL"))
        runtime["default"] = next(
            k for k in DEFAULT_PREFERENCE if k in registry)
    log.info("Default model: %s", registry[runtime["default"]].spec.label)


def get_model(requested: str | None) -> LoadedModel:
    if not requested:
        return registry[runtime["default"]]
    key = ALIASES.get(normalise_key(requested))
    if key is None:
        raise HTTPException(status_code=400,
                            detail=f"Unknown model '{requested}'. Available: {sorted(registry)}")
    if key not in registry:
        raise HTTPException(status_code=404,
                            detail=f"Model '{key}' is not loaded on this server. Available: {sorted(registry)}")
    return registry[key]


# --------------------------------------------------------------------------- #
# API schema
# --------------------------------------------------------------------------- #

class TopPrediction(BaseModel):
    class_name: str
    disease: str
    crop: str
    confidence: float


class PredictResponse(BaseModel):
    model_config = ConfigDict(protected_namespaces=())

    disease: str
    crop: str
    confidence: float
    is_healthy: bool
    symptoms: list[str]
    cause: str
    treatment: list[str]
    pesticide: list[str]
    organicTreatment: list[str]
    prevention: list[str]
    fertilizer: list[str]
    cropCare: list[str]
    class_name: str
    model: str                      # key: resnet50 | mobilenetv3
    model_label: str                # ResNet50 | MobileNetV3-Large
    top_predictions: list[TopPrediction]
    low_confidence: bool


class ModelInfo(BaseModel):
    key: str
    label: str
    num_classes: int
    parameters: int
    checkpoint: str
    is_default: bool


class HealthResponse(BaseModel):
    status: str
    # label of the default model (kept for older clients)
    model: str
    default_model: str
    num_classes: int
    device: str
    models: list[ModelInfo]


def describe(class_name: str) -> dict[str, Any]:
    info = DISEASE_INFO.get(class_name)
    if info is not None:
        return info
    crop, _, disease = class_name.partition(" - ")
    return {
        "crop": crop or "Unknown",
        "disease": disease or class_name,
        "is_healthy": "healthy" in class_name.lower(),
        "symptoms": [], "cause": "Information not available.", "treatment": [],
        "pesticide": [], "organicTreatment": [], "prevention": [],
        "fertilizer": [], "cropCare": [],
    }


# --------------------------------------------------------------------------- #
# App
# --------------------------------------------------------------------------- #

@asynccontextmanager
async def lifespan(app: FastAPI):
    load_models()
    yield
    log.info("Shutting down.")


app = FastAPI(
    title="PhytoDetect API",
    description="AI-powered leaf disease detection (ResNet50 / MobileNetV3-Large, 29 classes)",
    version="2.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router)


def model_infos() -> list[ModelInfo]:
    return [
        ModelInfo(
            key=m.spec.key, label=m.spec.label, num_classes=len(m.class_names),
            parameters=m.num_params, checkpoint=m.checkpoint.name,
            is_default=(m.spec.key == runtime["default"]),
        )
        for m in registry.values()
    ]


@app.get("/", response_model=HealthResponse)
async def health_check():
    default = registry[runtime["default"]]
    return HealthResponse(
        status="ok",
        model=default.spec.label,
        default_model=default.spec.key,
        num_classes=len(default.class_names),
        device=runtime["device"],
        models=model_infos(),
    )


@app.get("/models", response_model=list[ModelInfo])
async def list_models():
    return model_infos()


@app.get("/classes")
async def list_classes():
    default = registry[runtime["default"]]
    out = []
    for name in default.class_names:
        meta = describe(name)
        out.append({"class_name": name, "crop": meta["crop"], "disease": meta["disease"],
                    "is_healthy": meta["is_healthy"]})
    return out


def run_inference(loaded: LoadedModel, image: Image.Image) -> tuple[list[float], list[int]]:
    tensor = TRANSFORM(image).unsqueeze(0).to(runtime["device"])
    with torch.inference_mode():
        probs = F.softmax(loaded.net(tensor), dim=1)[0]
        values, indices = torch.topk(probs, k=min(TOP_K, probs.numel()))
    return values.tolist(), indices.tolist()


@app.post("/predict", response_model=PredictResponse)
async def predict(
    file: UploadFile = File(...),
    model: str | None = Query(
        default=None, description="resnet50 or mobilenetv3 (default: server default)"),
):
    loaded = get_model(model)

    if file.content_type and not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=422, detail="Uploaded file must be an image (JPEG/PNG/WEBP).")

    raw = await file.read()
    if not raw:
        raise HTTPException(status_code=422, detail="Empty file uploaded.")
    if len(raw) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413,
                            detail=f"Image too large (max {MAX_UPLOAD_BYTES // (1024 * 1024)} MB).")

    try:
        image = ImageOps.exif_transpose(
            Image.open(io.BytesIO(raw))).convert("RGB")
    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=422, detail="Cannot decode image. Send a valid JPEG, PNG or WEBP.")

    started = time.perf_counter()
    values, indices = await run_in_threadpool(run_inference, loaded, image)
    elapsed_ms = (time.perf_counter() - started) * 1000

    top: list[TopPrediction] = []
    for value, idx in zip(values, indices):
        name = loaded.class_names[idx]
        meta = describe(name)
        top.append(TopPrediction(
            class_name=name, disease=meta["disease"], crop=meta["crop"],
            confidence=round(float(value), 4),
        ))

    best = top[0]
    info = describe(best.class_name)
    log.info("[%s] %s (%.2f%%) in %.0f ms", loaded.spec.key, best.class_name,
             best.confidence * 100, elapsed_ms)

    return PredictResponse(
        disease=info["disease"],
        crop=info["crop"],
        confidence=best.confidence,
        is_healthy=info["is_healthy"],
        symptoms=info["symptoms"],
        cause=info["cause"],
        treatment=info["treatment"],
        pesticide=info["pesticide"],
        organicTreatment=info["organicTreatment"],
        prevention=info["prevention"],
        fertilizer=info["fertilizer"],
        cropCare=info["cropCare"],
        class_name=best.class_name,
        model=loaded.spec.key,
        model_label=loaded.spec.label,
        top_predictions=top,
        low_confidence=best.confidence < LOW_CONFIDENCE_THRESHOLD,
    )
