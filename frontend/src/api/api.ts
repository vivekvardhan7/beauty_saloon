import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 errors (unauthorized)
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await api.post('/auth/refresh', { refreshToken });
          const { accessToken } = response.data;
          
          localStorage.setItem('accessToken', accessToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh token failed, redirect to login
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  
  register: (userData: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    role: 'CUSTOMER' | 'VENDOR';
  }) => api.post('/auth/register', userData),
  
  getProfile: () => api.get('/auth/me'),
  
  refreshToken: (refreshToken: string) =>
    api.post('/auth/refresh', { refreshToken }),
};

// Shops API functions
export const shopsAPI = {
  getNearby: (params: { lat: number; lon: number; radius_km?: number }) =>
    api.get('/shops/nearby', { params }),
  
  getShopDetails: (id: string) => api.get(`/shops/${id}`),
  
  getShopServices: (id: string) => api.get(`/shops/${id}/services`),
  
  getShopReviews: (id: string, page?: number, limit?: number) =>
    api.get(`/shops/${id}/reviews`, { params: { page, limit } }),
};

// Services API functions
export const servicesAPI = {
  getAll: () => api.get('/services'),
  
  getById: (id: string) => api.get(`/services/${id}`),
  
  create: (serviceData: any) => api.post('/services', serviceData),
  
  update: (id: string, serviceData: any) => api.put(`/services/${id}`, serviceData),
  
  delete: (id: string) => api.delete(`/services/${id}`),
};

// Bookings API functions
export const bookingsAPI = {
  create: (bookingData: any) => api.post('/bookings', bookingData),
  
  getMyBookings: () => api.get('/bookings/me'),
  
  getById: (id: string) => api.get(`/bookings/${id}`),
  
  cancel: (id: string) => api.patch(`/bookings/${id}/cancel`),
};

// Payments API functions
export const paymentsAPI = {
  createIntent: (data: { bookingId: string; amount: number }) =>
    api.post('/payments/intent', data),
  
  getHistory: () => api.get('/payments/history'),
  
  getById: (id: string) => api.get(`/payments/${id}`),
};

// Vendor API functions
export const vendorAPI = {
  getBookings: () => api.get('/vendor/bookings'),
  
  updateBookingStatus: (id: string, status: string) =>
    api.patch(`/vendor/bookings/${id}/status`, { status }),
  
  getEarnings: () => api.get('/vendor/earnings'),
  
  getProfile: () => api.get('/vendor/profile'),
  
  updateProfile: (profileData: any) => api.put('/vendor/profile', profileData),
};

// Admin API functions
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  
  getVendors: (status?: string) => api.get('/admin/vendors', { params: { status } }),
  
  approveVendor: (id: string) => api.patch(`/admin/vendors/${id}/approve`),
  
  rejectVendor: (id: string) => api.patch(`/admin/vendors/${id}/reject`),
  
  suspendVendor: (id: string) => api.patch(`/admin/vendors/${id}/suspend`),
  
  getBookings: () => api.get('/admin/bookings'),
  
  getPayments: () => api.get('/admin/payments'),
};

export default api;
