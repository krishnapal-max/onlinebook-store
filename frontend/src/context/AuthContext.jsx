import { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { login, register, adminLogin, getProfile } from '../api/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      try {
        const { token } = JSON.parse(userInfo);
        const { data } = await getProfile();
        setUser(data.data);
      } catch (error) {
        localStorage.removeItem('userInfo');
        setUser(null);
      }
    }
    setLoading(false);
  };

  const loginUser = async (email, password) => {
    try {
      const { data } = await login(email, password);
      localStorage.setItem('userInfo', JSON.stringify(data.data));
      setUser(data.data);
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return { success: false, error: error.response?.data?.message };
    }
  };

  const registerUser = async (name, email, password) => {
    try {
      const { data } = await register(name, email, password);
      localStorage.setItem('userInfo', JSON.stringify(data.data));
      setUser(data.data);
      toast.success('Registration successful!');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return { success: false, error: error.response?.data?.message };
    }
  };

  const loginAdmin = async (email, password) => {
    try {
      const { data } = await adminLogin(email, password);
      localStorage.setItem('userInfo', JSON.stringify(data.data));
      setUser(data.data);
      toast.success('Admin login successful!');
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || 'Admin login failed');
      return { success: false, error: error.response?.data?.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    toast.success('Logged out successfully');
  };

  const isAdmin = () => user?.role === 'admin';
  const isCustomer = () => user?.role === 'customer';

  const value = {
    user,
    loading,
    loginUser,
    registerUser,
    loginAdmin,
    logout,
    isAdmin,
    isCustomer,
    checkAuth
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

