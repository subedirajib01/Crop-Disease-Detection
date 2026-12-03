import axios from "axios";
import { Platform } from "react-native";
import Constants from "expo-constants";

const DEFAULT_PORT = 8000;

/**
 * Resolves the backend base URL.
 * - A real URL in EXPO_PUBLIC_API_URL (e.g. http://192.168.1.20:8000 or https://api.example.com) is used as-is.
 * - "localhost" / 127.0.0.1 / empty: on web this is fine (browser and backend run on the same PC).
 *   In Expo Go on a phone, "localhost" is the phone itself, so the PC's address is taken from the
 *   Expo dev server instead (the same host that serves the JS bundle) and the backend port is kept.
 */
function resolveApiUrl(): string {
  const configured = (process.env.EXPO_PUBLIC_API_URL || "").trim().replace(/\/+$/, "");
  const loopback = /^https?:\/\/(localhost|127\.0\.0\.1)(:(\d+))?$/i.exec(configured);

  if (configured && !loopback) return configured;

  const port = loopback?.[3] ? Number(loopback[3]) : DEFAULT_PORT;
  if (Platform.OS !== "web") {
    const hostUri = Constants.expoConfig?.hostUri;
    const host = hostUri ? hostUri.split(":")[0] : "";
    if (host) return `http://${host}:${port}`;
  }
  return `http://localhost:${port}`;
}

export const API_URL = resolveApiUrl();
export const USE_MOCK_API = process.env.EXPO_PUBLIC_USE_MOCK_API === "true";

/** Optional: "resnet50" or "mobilenetv3". Empty = use the backend's default model. */
export const MODEL_KEY = (process.env.EXPO_PUBLIC_MODEL || "").trim().toLowerCase();

export const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 20000,
});

export interface BackendModelInfo {
  key: string;
  label: string;
  num_classes: number;
  parameters: number;
  checkpoint: string;
  is_default: boolean;
}

export interface BackendInfo {
  status: string;
  model: string;
  default_model: string;
  num_classes: number;
  device: string;
  models: BackendModelInfo[];
}

export async function getBackendInfo(): Promise<BackendInfo | null> {
  if (USE_MOCK_API) return null;
  try {
    const response = await apiClient.get<BackendInfo>("/", { timeout: 5000 });
    return response.data;
  } catch (error) {
    return null;
  }
}

export async function checkApiHealth(): Promise<boolean> {
  if (USE_MOCK_API) return true;
  try {
    await apiClient.get("/", { timeout: 5000 });
    return true;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return true;
    }
    return false;
  }
}
