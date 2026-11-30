import { api } from '@/lib/api/client';
import type { DashboardResponse } from './types';

export const getDashboard = () => api.get<DashboardResponse>('/users/me/dashboard');
