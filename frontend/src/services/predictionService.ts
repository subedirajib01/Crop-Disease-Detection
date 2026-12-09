import axios from "axios";
import { apiClient, MODEL_KEY, USE_MOCK_API } from "./api";
import { ApiError, DiseasePrediction, RawPredictionResponse } from "../types";
import { toArray, generateId } from "../utils/formatUtils";
import { getMimeTypeFromUri, getFileNameFromUri } from "../utils/imageUtils";
import { findDiseaseByClassName, findDiseaseByName } from "../data/diseases";

const MOCK_RESULT: RawPredictionResponse = {
  disease: "Early Blight",
  crop: "Tomato",
  confidence: 0.943,
  class_name: "Tomato - Early Blight",
  is_healthy: false,
  model: "resnet50",
  model_label: "ResNet50 (mock)",
};

function mapToPrediction(raw: RawPredictionResponse, imageUri: string, source: DiseasePrediction["source"]): DiseasePrediction {
  // The backend returns crop and disease separately ("Tomato" + "Early Blight"); the local
  // offline data uses the combined name ("Tomato Early Blight").
  // Prefer the exact backend class (e.g. "Corn (Maize) - Common Rust"); fall back to name matching.
  const matched =
    (raw.class_name ? findDiseaseByClassName(raw.class_name) : undefined) ??
    (raw.crop ? findDiseaseByName(`${raw.crop} ${raw.disease}`) : undefined) ??
    findDiseaseByName(raw.disease);
  return {
    id: generateId("prediction"),
    disease: raw.disease,
    crop: raw.crop || matched?.crop || "Unknown",
    confidence: raw.confidence,
    imageUri,
    createdAt: new Date().toISOString(),
    diseaseId: matched?.id ?? null,
    rawSymptoms: toArray(raw.symptoms),
    rawCause: toArray(raw.cause),
    rawTreatment: toArray(raw.treatment),
    rawPesticide: toArray(raw.pesticide),
    rawOrganicTreatment: toArray(raw.organicTreatment),
    rawPrevention: toArray(raw.prevention),
    rawFertilizer: toArray(raw.fertilizer),
    rawCropCare: toArray(raw.cropCare),
    source,
    className: raw.class_name,
    isHealthy: raw.is_healthy,
    modelLabel: raw.model_label || raw.model,
    lowConfidence: raw.low_confidence,
    topPredictions: raw.top_predictions,
  };
}

async function simulateMockPrediction(imageUri: string): Promise<DiseasePrediction> {
  await new Promise((resolve) => setTimeout(resolve, 1800));
  return mapToPrediction(MOCK_RESULT, imageUri, "mock");
}

async function buildFormData(imageUri: string): Promise<FormData> {
  const formData = new FormData();
  if (typeof document !== "undefined") {
    const res = await fetch(imageUri);
    const blob = await res.blob();
    const file = new File([blob], getFileNameFromUri(imageUri), { type: blob.type || "image/jpeg" });
    formData.append("file", file);
  } else {
    formData.append("file", { uri: imageUri, name: getFileNameFromUri(imageUri), type: getMimeTypeFromUri(imageUri) } as unknown as Blob);
  }
  return formData;
}

export async function predictDisease(imageUri: string): Promise<DiseasePrediction> {
  if (USE_MOCK_API) {
    return simulateMockPrediction(imageUri);
  }
  const formData = await buildFormData(imageUri);
  try {
    const response = await apiClient.post<RawPredictionResponse>("/predict", formData, {
      headers: { "Content-Type": "multipart/form-data" },
      // ?model=resnet50|mobilenetv3 - omitted when EXPO_PUBLIC_MODEL is empty (backend default is used)
      params: MODEL_KEY ? { model: MODEL_KEY } : undefined,
    });
    if (!response.data || !response.data.disease) {
      throw new ApiError("server", "errorPredictionFailed");
    }
    return mapToPrediction(response.data, imageUri, "backend");
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (axios.isAxiosError(error)) {
      if (error.code === "ECONNABORTED") throw new ApiError("timeout", "errorTimeout");
      if (!error.response) throw new ApiError("network", "errorNetwork");
      const status = error.response.status;
      if (status === 413) throw new ApiError("invalid_image", "errorImageTooLarge");
      if (status === 422) throw new ApiError("invalid_image", "errorInvalidImage");
      // 400 / 404 here mean a bad ?model= value or a model that is not loaded on the server.
      throw new ApiError("server", "errorPredictionFailed");
    }
    throw new ApiError("unknown", "errorGeneric");
  }
}
