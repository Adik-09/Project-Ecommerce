import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showSuccess, showError } = useToast();

  const fetchCurrentUser = async () => {
    try {
      const res = await api.get('/accounts/me/');
      setUser(res.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const login = async (credentials) => {
    try {
      const res = await api.post('/accounts/login/', credentials);
      setUser(res.data.user);
      showSuccess('Welcome back! Logged in successfully.');
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.non_field_errors?.[0] || err.response?.data?.detail || 'Invalid username or password.';
      showError(msg);
      return { success: false, error: err.response?.data };
    }
  };

  const register = async (userData) => {
    try {
      const res = await api.post('/accounts/register/', userData);
      setUser(res.data.user);
      showSuccess('Account created successfully! Welcome to the store.');
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data };
    }
  };

  const logout = async () => {
    try {
      await api.post('/accounts/logout/');
      setUser(null);
      showSuccess('Logged out successfully.');
    } catch (err) {
      setUser(null);
    }
  };

  const updateProfile = async (data) => {
    try {
      const res = await api.put('/accounts/profile/', data);
      setUser(res.data.user);
      showSuccess('Profile updated successfully.');
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data };
    }
  };

  const changePassword = async (data) => {
    try {
      await api.post('/accounts/change-password/', data);
      showSuccess('Password changed successfully.');
      return { success: true };
    } catch (err) {
      return { success: false, error: err.response?.data };
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
