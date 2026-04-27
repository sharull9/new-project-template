import { API_BASE_URL, COOKIE_NAME } from "@/constants";
import axios from "axios";

/**
 * Base HTTP client for JSON APIs
 */
export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * HTTP client for file uploads (multipart/form-data)
 */
export const uploadClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

/**
 * Attach auth token to every request
 */
const attachAuthInterceptor = (client: typeof httpClient) => {
  client.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem(COOKIE_NAME);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
};

attachAuthInterceptor(httpClient);
attachAuthInterceptor(uploadClient);

import { authApi } from "@/modules/auth/api";

export const api = {
  auth: authApi,
} as const;
