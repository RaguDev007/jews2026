import axios from 'axios';

/**
 * ================================================================
 * API LAYER — axiosClient
 * ----------------------------------------------------------------
 * ONE shared axios instance for the whole app so we configure the
 * base URL and auth header logic exactly once.
 *   - Public calls (products, categories, rates, contact) just work.
 *   - Admin calls automatically get "Authorization: Bearer <token>"
 *     attached if an admin is logged in (token read from localStorage).
 * ================================================================
 */
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
});

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token && config.url?.includes('/admin')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalizes backend error shape { message } or { errors: {field: msg} }
// into a single readable string for toasts/alerts.
export function extractErrorMessage(error) {
  const data = error?.response?.data;
  if (!data) return 'Something went wrong. Please try again.';
  if (data.message) return data.message;
  if (data.errors) return Object.values(data.errors).join(', ');
  return 'Something went wrong. Please try again.';
}

export default axiosClient;
