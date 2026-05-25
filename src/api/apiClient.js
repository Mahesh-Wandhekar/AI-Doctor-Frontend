// ===== API CLIENT — JWT-injecting fetch wrapper =====
// Matches backend at http://localhost:8080 (Spring Boot)

const BASE_URL = 'http://localhost:8080';

/**
 * Core API helper — injects JWT token, handles 401 redirect, throws on error
 * @param {string} path - API path e.g. '/chat/message'
 * @param {RequestInit} options - fetch options
 * @returns {Promise<any>} parsed JSON response
 */
export async function apiCall(path, options = {}) {
  const token = localStorage.getItem('ai_doctor_token');

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (response.status === 401) {
    localStorage.clear();
    window.location.href = '/login';
    return null;
  }

  if (!response.ok) {
    const text = await response.text();
    let errorMsg = `Error ${response.status}`;
    try {
      const json = JSON.parse(text);
      errorMsg = json.message || json.error || errorMsg;
    } catch {
      errorMsg = text || errorMsg;
    }
    throw new Error(errorMsg);
  }

  // Handle empty responses (204 No Content)
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  return null;
}

// ===== AUTH APIs =====
export const authAPI = {
  register: (data) =>
    apiCall('/register', { method: 'POST', body: JSON.stringify(data) }),

  login: (mobile, password) =>
    apiCall('/login', {
      method: 'POST',
      body: JSON.stringify({ mobile, password }),
    }),
};

// ===== CHAT APIs =====
export const chatAPI = {
  sendMessage: (message) =>
    apiCall('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ message }),
    }),

  getHistory: () => apiCall('/chat/history'),
};

// ===== AI APIs =====
export const aiAPI = {
  analyze: (message, language, history = []) =>
    apiCall('/ai/analyze', {
      method: 'POST',
      body: JSON.stringify({ message, language, history }),
    }),

  getFollowup: (message, language) =>
    apiCall('/ai/followup', {
      method: 'POST',
      body: JSON.stringify({ message, language }),
    }),
};

// ===== USER APIs =====
export const userAPI = {
  getProfile: () => apiCall('/user/profile'),

  updateProfile: (data) =>
    apiCall('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

// ===== Language Utilities =====
export const LANGUAGES = [
  { code: 'en', label: 'English',    native: 'English',    sttCode: 'en-US', flag: '🇺🇸' },
  { code: 'hi', label: 'Hindi',      native: 'हिंदी',       sttCode: 'hi-IN', flag: '🇮🇳' },
  { code: 'mr', label: 'Marathi',    native: 'मराठी',       sttCode: 'mr-IN', flag: '🇮🇳' },
  { code: 'ta', label: 'Tamil',      native: 'தமிழ்',      sttCode: 'ta-IN', flag: '🇮🇳' },
  { code: 'te', label: 'Telugu',     native: 'తెలుగు',     sttCode: 'te-IN', flag: '🇮🇳' },
  { code: 'kn', label: 'Kannada',    native: 'ಕನ್ನಡ',      sttCode: 'kn-IN', flag: '🇮🇳' },
  { code: 'bn', label: 'Bengali',    native: 'বাংলা',      sttCode: 'bn-IN', flag: '🇮🇳' },
  { code: 'gu', label: 'Gujarati',   native: 'ગુજરાતી',    sttCode: 'gu-IN', flag: '🇮🇳' },
  { code: 'ml', label: 'Malayalam',  native: 'മലയാളം',    sttCode: 'ml-IN', flag: '🇮🇳' },
  { code: 'pa', label: 'Punjabi',    native: 'ਪੰਜਾਬੀ',     sttCode: 'pa-IN', flag: '🇮🇳' },
];

export function langToSTTCode(lang) {
  const found = LANGUAGES.find((l) => l.code === lang);
  return found ? found.sttCode : 'en-US';
}

export function getLangLabel(code) {
  const found = LANGUAGES.find((l) => l.code === code);
  return found ? `${found.flag} ${found.native}` : code;
}
