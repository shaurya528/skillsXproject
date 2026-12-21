import { api, type Query } from '@/lib/api/client';
import type { Paginated } from '@/lib/api/types';
import type { Contact } from '@/features/profile/types';
import type { Talent } from './types';

export const searchTalent = (query: Query) => api.get<Paginated<Talent>>('/users', { query });

export const getUser = (id: string) => api.get<Talent>(`/users/${id}`);

// Answers 200 for a teammate (the lead of my project, or a member of the project I lead),
// 403 for everybody else
export const getUserContact = (id: string) => api.get<Contact>(`/users/${id}/contact`);
