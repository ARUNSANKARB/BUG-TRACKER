import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginRequest, signup as signupRequest } from '../services/auth';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('bugtracker_user');
    const storedToken = localStorage.getItem('bugtracker_token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await loginRequest({ email, password });
    localStorage.setItem('bugtracker_token', response.token);
    localStorage.setItem('bugtracker_user', JSON.stringify(response.user));
    setUser(response.user);
    navigate('/dashboard');
  };

  const signup = async (name: string, email: string, password: string) => {
    const response = await signupRequest({ name, email, password });
    localStorage.setItem('bugtracker_token', response.token);
    localStorage.setItem('bugtracker_user', JSON.stringify(response.user));
    setUser(response.user);
    navigate('/dashboard');
  };

  const logout = () => {
    localStorage.removeItem('bugtracker_token');
    localStorage.removeItem('bugtracker_user');
    setUser(null);
    navigate('/login');
  };

  const value = useMemo(() => ({ user, loading, login, signup, logout }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
};
