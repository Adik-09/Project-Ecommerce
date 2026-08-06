import axios from 'axios';

const api = axios.create({
  baseURL: '/',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Utility to get cookie by name
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

// Request interceptor to ensure /api/ prefix and attach CSRF token automatically
api.interceptors.request.use(
  async (config) => {
    // Ensure URL starts with /api/
    if (config.url && !config.url.startsWith('/api') && !config.url.startsWith('http')) {
      config.url = `/api${config.url.startsWith('/') ? '' : '/'}${config.url}`;
    }

    let csrfToken = getCookie('csrftoken');
    if (!csrfToken && ['post', 'put', 'delete', 'patch'].includes(config.method)) {
      try {
        await axios.get('/api/csrf/', { withCredentials: true });
        csrfToken = getCookie('csrftoken');
      } catch (err) {
        console.warn('Could not fetch CSRF token:', err);
      }
    }
    if (csrfToken) {
      config.headers['X-CSRFToken'] = csrfToken;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || 'http://localhost:8000/admin/';

export default api;
