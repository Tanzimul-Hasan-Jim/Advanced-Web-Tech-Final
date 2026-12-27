import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000",
  headers: {
    "Content-Type": "application/json",
  },
});

export function getApiErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { message?: string | string[]; error?: string }
      | undefined;
    if (Array.isArray(data?.message)) {
      return data.message;
    }
    if (typeof data?.message === "string" && data.message.trim().length > 0) {
      return [data.message];
    }
    if (typeof data?.error === "string" && data.error.trim().length > 0) {
      return [data.error];
    }
    return [error.message || "Request failed."];
  }
  if (error instanceof Error) {
    return [error.message];
  }
  return ["An unexpected error occurred."];
}

export function extractArray<T>(payload: unknown): T[] {
  if (Array.isArray(payload)) {
    return payload as T[];
  }
  if (payload && typeof payload === "object" && "data" in payload) {
    const inner = (payload as { data?: unknown }).data;
    if (Array.isArray(inner)) {
      return inner as T[];
    }
  }
  return [];
}

export function extractItem<T>(payload: unknown): T {
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}
