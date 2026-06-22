import axios from "axios";
import { ContactFormData, ContactResponse, HealthResponse, MetricsResponse } from "@/types";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      console.error(`[API Error ${status}]`, data);
      return Promise.reject({ status, data });
    }
    return Promise.reject({ status: 0, data: { message: "Network error" } });
  }
);

export const contactApi = {
  send: (data: ContactFormData): Promise<ContactResponse> =>
    api.post("/contact", data).then((res) => res.data),
};

export const healthApi = {
  check: (): Promise<HealthResponse> =>
    api.get("/health").then((res) => res.data),
};

export const metricsApi = {
  get: (): Promise<MetricsResponse> =>
    api.get("/metrics").then((res) => res.data),
};

export default api;
