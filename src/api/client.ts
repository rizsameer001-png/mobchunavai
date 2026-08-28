/**
 * Centralized Axios REST API Client
 * Base URL: https://chunavjsx.onrender.com/
 */

import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { BASE_URL, APP_CONFIG } from "../config/constants";
import { secureStore } from "../utils/secureStore";

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: APP_CONFIG.apiTimeoutMs,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request Interceptor: Attach Auth Token
apiClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const token = await secureStore.getItemAsync(APP_CONFIG.tokenStorageKey);
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.warn("Error attaching token in request interceptor", err);
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle Token Expiry & HTTP Errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      console.warn("Session expired or unauthorized (401). Clearing stale token.");
      await secureStore.deleteItemAsync(APP_CONFIG.tokenStorageKey);
    }

    // Friendly error messaging
    const errorMessage =
      (error.response?.data as { error?: string; message?: string })?.error ||
      (error.response?.data as { error?: string; message?: string })?.message ||
      (error.code === "ECONNABORTED" ? "Request timed out. Please check network connection." : null) ||
      error.message ||
      "An unexpected network error occurred";

    return Promise.reject(new Error(errorMessage));
  }
);

export default apiClient;
