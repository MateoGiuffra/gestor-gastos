import i18n from "@/i18n/config";
import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Required for HttpOnly cookies
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor for language
api.interceptors.request.use((config) => {
  config.headers["Accept-Language"] = i18n.language;
  return config;
});

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't show toast for 401 as it's handled by AuthContext (logout/redirect)
    // and for login errors which are handled specifically in the form
    const status = error.response?.status;
    // Only show global toast for generic errors (500, network, etc)
    // Specific business errors (400, 404, etc) can be handled by components
    if (status >= 500 || !status) {
      toast.error(i18n.t('common.generic_error'));
    }

    return Promise.reject(error);
  }
);
