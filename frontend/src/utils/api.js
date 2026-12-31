import axios from 'axios';
import API_CONFIG from '../config/api';

// Create axios instance with correct base URL
const api = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    timeout: API_CONFIG.TIMEOUT,
    withCredentials: true, // Important for CORS
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
        
        // Add token if exists
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        
        return config;
    },
    (error) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        console.log(`📥 API Response: ${response.status} ${response.config.url}`);
        return response;
    },
    async (error) => {
        console.error('❌ API Error:', {
            url: error.config?.url,
            status: error.response?.status,
            message: error.message,
            response: error.response?.data
        });

        // Handle connection refused
        if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
            console.error('⚠️ Backend connection refused. Make sure:');
            console.error('1. Backend server is running on port 5001');
            console.error('2. Check: http://localhost:5001/health');
            console.error('3. No firewall blocking port 5001');
        }

        // Handle specific error cases
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    localStorage.removeItem('token');
                    window.location.href = '/login';
                    break;
                case 404:
                    console.error('API endpoint not found:', error.config.url);
                    break;
                case 500:
                    console.error('Server error. Please try again later.');
                    break;
                default:
                    console.error(`Unhandled API error: ${error.response.status}`);
            }
        }

        return Promise.reject({
            success: false,
            message: error.response?.data?.message || error.message || 'Network error. Please check your connection.',
            error: error.response?.data || error.message
        });
    }
);

// Health check
export const checkBackendHealth = async () => {
    try {
        console.log('🔍 Checking backend health...');
        const response = await api.get('/health');
        console.log('✅ Backend is healthy:', response.data);
        return { success: true, data: response.data };
    } catch (error) {
        console.error('❌ Backend health check failed:', error.message);
        return { 
            success: false, 
            message: 'Backend server is not running. Please start the backend server on port 5001.',
            error: error.message 
        };
    }
};

// Member API
export const memberAPI = {
    register: async (data) => {
        console.log('📝 Registering member:', data);
        try {
            const response = await api.post('/api/members', data);
            console.log('✅ Registration successful:', response.data);
            return response.data;
        } catch (error) {
            console.error('❌ Registration failed:', error);
            throw error;
        }
    },
    getAll: () => api.get('/api/members'),
    getStats: () => api.get('/api/members/stats'),
};

// Contact API
export const contactAPI = {
    submit: async (data) => {
        console.log('📧 Submitting contact form:', data);
        try {
            const response = await api.post('/api/contact', data);
            console.log('✅ Contact form submitted:', response.data);
            return response.data;
        } catch (error) {
            console.error('❌ Contact form failed:', error);
            throw error;
        }
    },
    getAll: () => api.get('/api/contact'),
};

// Auth API
export const authAPI = {
    register: (data) => api.post('/api/auth/register', data),
    login: (data) => api.post('/api/auth/login', data),
    getProfile: () => api.get('/api/auth/me'),
};

export default api;