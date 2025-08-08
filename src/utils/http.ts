import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import { useAuthStore } from '@/stores/auth';
import { ApiError } from '@/types/employee';

// 創建 axios 實例
const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 請求攔截器
http.interceptors.request.use(
  (config) => {
    const authStore = useAuthStore();
    const token = authStore.token;
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 響應攔截器
http.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    const authStore = useAuthStore();
    
    if (error.response?.status === 401) {
      // 清除認證狀態
      authStore.logout();
      
      // 根據認證模式決定重導向方式
      const authMode = import.meta.env.VITE_AUTH_MODE;
      if (authMode === 'sso') {
        // SSO 模式直接導向 SSO 登入 URL
        const ssoUrl = import.meta.env.VITE_SSO_LOGIN_URL;
        if (ssoUrl) {
          window.location.href = ssoUrl;
        }
      } else {
        // 本地模式導向登入頁
        window.location.href = '/login';
      }
    }
    
    // 標準化錯誤格式
    const apiError: ApiError = {
      code: error.response?.data?.code || 'UNKNOWN_ERROR',
      message: error.response?.data?.message || error.message || '發生未知錯誤',
      traceId: error.response?.data?.traceId,
    };
    
    return Promise.reject(apiError);
  }
);

export default http;
