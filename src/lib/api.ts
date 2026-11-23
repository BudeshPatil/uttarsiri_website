import axios from "axios";

export const ACCESS_TOKEN_KEY = "uttarsiri_access_token";
export const REFRESH_TOKEN_KEY = "uttarsiri_refresh_token";
export const AUTH_EXPIRED_EVENT = "uttarsiri:auth-expired";

const isBrowser = () => typeof window !== "undefined";

export function getAccessToken(): string | null {
  if (!isBrowser()) return null;
  try {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function getRefreshToken(): string | null {
  if (!isBrowser()) return null;
  try {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAuthTokens(accessToken: string, refreshToken?: string | null) {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  } catch {
    // storage unavailable
  }
}

export function clearAuthTokens() {
  if (!isBrowser()) return;
  try {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  } catch {
    // storage unavailable
  }
}

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** API envelope returned by the backend: { success, message, data } */
export type ApiEnvelope<T> = {
  success?: boolean;
  message?: string;
  data?: T;
};

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5004/api",
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new ApiError("We couldn't reach our server right now. Please check your connection and try again."),
      );
    }
    const status: number = error.response.status;
    if (status === 401) {
      const hadToken = Boolean(getAccessToken());
      clearAuthTokens();
      if (hadToken && isBrowser()) {
        window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
      }
    }
    const message =
      error.response.data?.message ||
      error.message ||
      "Something went wrong. Please try again.";
    return Promise.reject(new ApiError(message, status));
  },
);

/** Unwraps the `.data` payload from the API envelope (the axios client already returns the envelope). */
export function unwrap<T>(response: unknown): T {
  return ((response as ApiEnvelope<T> | undefined)?.data ?? ({} as T)) as T;
}

export default api;
