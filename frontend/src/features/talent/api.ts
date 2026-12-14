import { api, type Query } from '@/lib/api/client';
import type { Paginated } from '@/lib/api/types';
import type { Talent } from './types';

export const searchTalent = (query: Query) => api.get<Paginated<Talent>>('/users', { query });

export const getUser = (id: string) => api.get<Talent>(`/users/${id}`);
