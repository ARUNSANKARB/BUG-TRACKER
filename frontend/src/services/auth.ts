import api from './api';

export interface AuthPayload {
  name?: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  user: { id: string; name: string; email: string; role: string };
  token: string;
}

export const signup = (payload: AuthPayload) => api.post<AuthResponse>('/api/auth/signup', payload).then((res) => res.data);
export const login = (payload: AuthPayload) => api.post<AuthResponse>('/api/auth/login', payload).then((res) => res.data);
