import api from './api';

export interface BugPayload {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'closed';
  screenshot?: string;
}

export interface BugRecord extends BugPayload {
  _id: string;
  reporter: { name: string; email: string; role: string };
  createdAt: string;
  updatedAt: string;
}

export interface BugListResponse {
  bugs: BugRecord[];
  total: number;
  page: number;
  limit: number;
}

export const fetchBugs = (params?: Record<string, string | number>) =>
  api.get<BugListResponse>('/api/bugs', { params }).then((res) => res.data);

export const createBug = (payload: BugPayload) => api.post<BugRecord>('/api/bugs', payload).then((res) => res.data);
export const updateBug = (id: string, payload: Partial<BugPayload>) => api.put<BugRecord>(`/api/bugs/${id}`, payload).then((res) => res.data);
export const deleteBug = (id: string) => api.delete<{ message: string }>(`/api/bugs/${id}`).then((res) => res.data);
