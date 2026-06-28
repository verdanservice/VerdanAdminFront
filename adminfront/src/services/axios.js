import axios from 'axios';

const apiInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://api.verdan.com/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

apiInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('admin_refresh_token');
        if (refreshToken) {
          // Mock refreshing token API
          const mockNewToken = 'mock_new_access_token_' + Date.now();
          localStorage.setItem('admin_token', mockNewToken);
          originalRequest.headers.Authorization = `Bearer ${mockNewToken}`;
          return apiInstance(originalRequest);
        }
      } catch (err) {
        console.error('Session refresh failed', err);
      }
      
      // Cleanup expired keys
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_refresh_token');
      localStorage.removeItem('admin_auth');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiInstance;
