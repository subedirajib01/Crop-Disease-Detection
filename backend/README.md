# PhytoDetect Backend

FastAPI + PyTorch backend for leaf disease detection. Serves **ResNet50** and/or
**MobileNetV3-Large** (29 classes: Apple, Bell Pepper, Cherry, Corn, Grape, Peach, Potato,
Strawberry, Tomato).

## Layout

```
Crop-Disease-Detection/
├── backend/            this folder (main.py, disease_data.py, class_names.json)
├── frontend/           Expo app
└── models/             checkpoints (shared with the notebooks)
    ├── resnet50_feature_extraction.pth
    └── mobilenetv3_large.pth
```

The checkpoints live in the repo-level `models/` folder, so tell the backend where they are
before starting it (paths relative to `backend/`):

```bash
# Git Bash
export RESNET50_CHECKPOINT=../models/resnet50_feature_extraction.pth
export MOBILENETV3_CHECKPOINT=../models/mobilenetv3_large.pth   # use your exact file name

# Command Prompt
set RESNET50_CHECKPOINT=..\models\resnet50_feature_extraction.pth
set MOBILENETV3_CHECKPOINT=..\models\mobilenetv3_large.pth
```

Either one alone is enough; the server loads whichever is set. (If you prefer, copying the
files into `backend/models/` also works without any variables.)
Accepted formats: `{"model_state_dict": ...}`, `{"state_dict": ...}` or a bare state dict.
Class names come from `class_names` / `class_to_idx` in the checkpoint, else `class_names.json`.

## Setup (Windows)

```bat
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

`--host 0.0.0.0` is required so a phone on the same Wi-Fi can reach the server.
On first run, allow Python through Windows Firewall (private network) or the phone
will time out.

## Settings (environment variables, all optional)

| Variable | Default | Meaning |
|---|---|---|
| `DEFAULT_MODEL` | `resnet50` if loaded | `resnet50` or `mobilenetv3` |
| `RESNET50_CHECKPOINT` / `MOBILENETV3_CHECKPOINT` | auto-detect | explicit checkpoint path |
| `LOW_CONFIDENCE_THRESHOLD` | `0.60` | below this the response sets `low_confidence: true` |
| `MAX_UPLOAD_MB` | `10` | upload size limit |
| `PHYTODETECT_DEVICE` | `cuda` if available | force `cpu` or `cuda` |

Example: `set DEFAULT_MODEL=mobilenetv3` then start uvicorn.

## API

Interactive docs: `http://<pc-ip>:8000/docs`

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | health + loaded models (`status`, `default_model`, `num_classes`, `device`, `models[]`) |
| GET | `/models` | loaded models |
| GET | `/classes` | the 29 supported classes |
| POST | `/predict` | `multipart/form-data`, field `file` (JPEG/PNG/WEBP); optional `?model=resnet50\|mobilenetv3` |

`POST /predict` response:

```json
{
  "disease": "Early Blight",
  "crop": "Tomato",
  "confidence": 0.9362,
  "is_healthy": false,
  "symptoms": ["..."], "cause": "...", "treatment": ["..."], "pesticide": ["..."],
  "organicTreatment": ["..."], "prevention": ["..."], "fertilizer": ["..."], "cropCare": ["..."],
  "class_name": "Tomato - Early Blight",
  "model": "resnet50",
  "model_label": "ResNet50",
  "top_predictions": [
    {"class_name": "Tomato - Early Blight", "disease": "Early Blight", "crop": "Tomato", "confidence": 0.9362}
  ],
  "low_confidence": false
}
```

Errors: `400` unknown `model`, `404` model not loaded, `413` image too large,
`422` not an image / undecodable / empty.

Quick test: `curl.exe -X POST -F "file=@leaf.jpg" http://localhost:8000/predict`
(add `?model=mobilenetv3` to pick a model).

## Connecting the Expo app

`.env` in the project root:

```
EXPO_PUBLIC_USE_MOCK_API=false
EXPO_PUBLIC_API_URL=http://localhost:8000
EXPO_PUBLIC_MODEL=
```

- **Web** (`npx expo start --web`): `localhost` works as is.
- **Expo Go on a phone**: keep `localhost`; the app takes your PC's address from the Expo dev
  server and uses port 8000. Phone and PC must be on the same Wi-Fi. If it still can't connect,
  set `EXPO_PUBLIC_API_URL=http://<your-pc-ip>:8000` (`ipconfig` -> IPv4 address).
- **Choose a model**: `EXPO_PUBLIC_MODEL=resnet50` or `mobilenetv3`; empty uses the server default.
- Restart Expo with `npx expo start -c` after editing `.env`.

## Notes

- Input preprocessing matches training: resize to 224x224, ImageNet mean/std normalisation.
- The 29-class model does **not** include Tomato Leaf Mold, Spider Mites, Target Spot or Mosaic
  Virus (they were in the old 15-class model).
