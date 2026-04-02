import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { id, name, email, avatar }
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      // TODO: replace with real API call
      // const res = await fetch('/api/auth/login', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password }),
      // });
      // const data = await res.json();
      // if (!res.ok) throw new Error(data.message || 'Login failed');
      // localStorage.setItem('token', data.token);
      // setUser(data.user);

      await new Promise(res => setTimeout(res, 1000)); // simulate network
      if (email && password) {
        const mockUser = {
          id: '1',
          name: email.split('@')[0],
          email,
          avatar: null,
          role: email === 'admin@udee.com' ? 'admin' : 'user', // TODO: comes from API response
        };
        localStorage.setItem('userId', mockUser.id);
        setUser(mockUser);
        return { success: true };
      } else {
        throw new Error('กรุณากรอก Email และรหัสผ่าน');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async ({ name, email, phone, password }) => {
    setLoading(true);
    setError(null);
    try {
      // TODO: replace with real API call
      // const res = await fetch('/api/auth/register', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ name, email, phone, password }),
      // });
      // const data = await res.json();
      // if (!res.ok) throw new Error(data.message || 'Register failed');
      // localStorage.setItem('token', data.token);
      // setUser(data.user);

      await new Promise(res => setTimeout(res, 1000)); // simulate network
      const mockUser = { id: '1', name, email, avatar: null, role: 'user' };
      localStorage.setItem('userId', mockUser.id);
      setUser(mockUser);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('token');
    setUser(null);
    setError(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
