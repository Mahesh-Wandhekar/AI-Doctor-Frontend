import React, { createContext, useContext, useReducer, useEffect } from 'react';

// ===== Auth Context =====
const AuthContext = createContext(null);

// ===== State Shape =====
const initialState = {
  token: null,
  user: null,        // { userId, name, mobile, language }
  isLoading: true,   // true while restoring from localStorage
};

// ===== Reducer =====
function authReducer(state, action) {
  switch (action.type) {
    case 'RESTORE':
      return { ...state, token: action.token, user: action.user, isLoading: false };

    case 'LOGIN':
      return { ...state, token: action.token, user: action.user, isLoading: false };

    case 'LOGOUT':
      return { token: null, user: null, isLoading: false };

    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.user } };

    case 'SET_LOADING':
      return { ...state, isLoading: action.value };

    default:
      return state;
  }
}

// ===== Provider =====
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Restore session from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem('ai_doctor_token');
    const userRaw = localStorage.getItem('ai_doctor_user');

    if (token && userRaw) {
      try {
        const user = JSON.parse(userRaw);
        dispatch({ type: 'RESTORE', token, user });
      } catch {
        localStorage.clear();
        dispatch({ type: 'RESTORE', token: null, user: null });
      }
    } else {
      dispatch({ type: 'RESTORE', token: null, user: null });
    }
  }, []);

  // ===== Actions =====
  function login(data) {
    const user = {
      userId:   data.userId,
      name:     data.name,
      mobile:   data.mobile,
      language: data.language,
    };
    localStorage.setItem('ai_doctor_token', data.token);
    localStorage.setItem('ai_doctor_user', JSON.stringify(user));
    dispatch({ type: 'LOGIN', token: data.token, user });
  }

  function logout() {
    localStorage.clear();
    dispatch({ type: 'LOGOUT' });
  }

  function updateUser(updates) {
    const updatedUser = { ...state.user, ...updates };
    localStorage.setItem('ai_doctor_user', JSON.stringify(updatedUser));
    dispatch({ type: 'UPDATE_USER', user: updates });
  }

  const value = {
    token:     state.token,
    user:      state.user,
    isLoading: state.isLoading,
    isLoggedIn: !!state.token,
    language:  state.user?.language || 'en',
    login,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// ===== Hook =====
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
