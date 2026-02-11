import axios from 'axios';
import authService from './authService';
import { API_URL } from '../config';

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add JWT token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = authService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Handle form-urlencoded if needed
    if (config.headers['Content-Type'] === 'application/x-www-form-urlencoded' && 
        config.data && typeof config.data === 'object' && 
        !(config.data instanceof URLSearchParams)) {
      const params = new URLSearchParams();
      Object.keys(config.data).forEach(key => {
        params.append(key, config.data[key]);
      });
      config.data = params;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 errors and token refresh
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If 401 and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Don't retry login requests
      if (originalRequest.url?.includes('/auth/login')) {
        return Promise.reject(error);
      }
      
      try {
        // Attempt to refresh token
        const newToken = await authService.refreshToken();
        if (newToken) {
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, logout user
        authService.logout();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    // Handle 403 Forbidden (insufficient permissions)
    if (error.response?.status === 403) {
      console.error('Access Denied: Insufficient permissions');
      // You can show a toast notification here
    }
    
    return Promise.reject(error);
  }
);

export default axiosInstance;
