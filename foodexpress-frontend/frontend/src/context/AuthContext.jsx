import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authAPI, tokenHelpers } from '../services/api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [isGuest, setIsGuest] = useState(true);
  const [loading, setLoading] = useState(true);

  // ── Restore session on mount ──
  useEffect(() => {
    const restore = async () => {
      const token = tokenHelpers.get();
      if (!token) { setLoading(false); return; }
      try {
        const res = await authAPI.getProfile();
        if (res?.data) { setUser(res.data); setIsGuest(false); }
        else            { tokenHelpers.remove(); }
      } catch { tokenHelpers.remove(); }
      finally { setLoading(false); }
    };
    restore();

    // Listen for 401 events (token expiry)
    const handle401 = () => { setUser(null); setIsGuest(true); };
    window.addEventListener('fe:unauthorized', handle401);
    return () => window.removeEventListener('fe:unauthorized', handle401);
  }, []);

  // ── Login ──
  const login = useCallback(async (email, password) => {
    try {
      const res = await authAPI.login(email, password);
      if (res?.data?.token) {
        tokenHelpers.set(res.data.token);
        setUser(res.data); setIsGuest(false);
        return true;
      }
      return false;
    } catch (err) {
      if (err.status === 401 || err.status === 400) return false;
      throw err;
    }
  }, []);

  // ── Signup ──
  const signup = useCallback(async (name, email, password, phone, address) => {
    try {
      const res = await authAPI.signup(name, email, password, phone, address);
      if (res?.data?.token) {
        tokenHelpers.set(res.data.token);
        setUser(res.data); setIsGuest(false);
        return true;
      }
      return false;
    } catch (err) {
      if (err.status === 409) return 'duplicate';
      throw err;
    }
  }, []);

  // ── Logout ──
  const logout = useCallback(() => {
    tokenHelpers.remove();
    setUser(null); setIsGuest(true);
  }, []);

  // ── Update user (profile edit) ──
  const updateUser = useCallback(async (data) => {
    try {
      const res = await authAPI.updateProfile(data);
      if (res?.data) { setUser(res.data); return res.data; }
    } catch (err) {
      // Fallback: update locally for local mode
      setUser(prev => ({ ...prev, ...data }));
    }
  }, []);

  // ── Helpers used in profile/orders ──
  const addOrder = useCallback((order) => {
    const history = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    history.unshift({ ...order, userId: user?.email, date: new Date().toISOString() });
    localStorage.setItem('orderHistory', JSON.stringify(history));
    setUser(prev => prev ? { ...prev,
      totalOrders:   (prev.totalOrders  || 0) + 1,
      loyaltyPoints: (prev.loyaltyPoints || 0) + 10,
    } : prev);
  }, [user]);

  const addReview = useCallback((trackingId, review) => {
    const reviews = JSON.parse(localStorage.getItem('orderReviews') || '{}');
    reviews[trackingId] = review;
    localStorage.setItem('orderReviews', JSON.stringify(reviews));
  }, []);

  const clearOrderHistory = useCallback(() => {
    const all = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    const filtered = all.filter(o => o.userId !== user?.email);
    localStorage.setItem('orderHistory', JSON.stringify(filtered));
  }, [user]);

  const value = {
    user, isGuest, loading,
    login, signup, logout, updateUser,
    addOrder, addReview, clearOrderHistory,
    // Convenience flags
    isLoggedIn: !isGuest && !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
