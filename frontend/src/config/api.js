// frontend/src/config/api.js
const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5001',
  TIMEOUT: 15000,
  ENDPOINTS: {
    MEMBERS: '/api/members',
    MEMBER_STATUS: (id) => `/api/members/${id}/status`,
    MEMBER_DELETE: (id) => `/api/members/${id}`,
    EXPORT_CSV: '/api/members/export/csv',
    AI_CHAT: '/api/ai/chat'
  }
};

export default API_CONFIG;