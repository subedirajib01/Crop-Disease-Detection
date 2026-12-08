import axios from "axios";
import { apiClient, USE_MOCK_API } from "./api";
import { getAssistantResponse } from "../data/assistantResponses";
import { ChatMessage, Language } from "../types";

const MAX_HISTORY = 8;
const CHAT_TIMEOUT_MS = 35000;

/**
 * Asks the backend assistant (POST /chat). The LLM key lives only on the server.
 * If the server is unreachable, the reply is empty, or mock mode is on, it falls
 * back to the local rule-based answers so the screen always responds.
 *
 * `history` is the conversation so far, WITHOUT the new question.
 */
export async function askAssistant(
    history: ChatMessage[],
    question: string,
    language: Language
): Promise<string> {
    if (USE_MOCK_API) {
        return getAssistantResponse(question, language);
    }

    try {
        const messages = [
            ...history.slice(-MAX_HISTORY).map((m) => ({ role: m.role, text: m.text })),
            { role: "user" as const, text: question },
        ];
        const response = await apiClient.post<{ reply?: string }>(
            "/chat",
            { messages, language },
            { timeout: CHAT_TIMEOUT_MS }
        );
        const reply = response.data?.reply;
        if (typeof reply === "string" && reply.trim()) {
            return reply.trim();
        }
    } catch (error) {
        if (__DEV__) {
            const status = axios.isAxiosError(error) ? error.response?.status ?? "no response" : "error";
            console.warn(`[assistant] /chat failed (${status}), using local answers`);
        }
    }

    return getAssistantResponse(question, language);
}