export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
export const API_ORIGIN = API_BASE.replace(/\/api\/?$/, '');
