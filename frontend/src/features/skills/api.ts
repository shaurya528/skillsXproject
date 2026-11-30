import { api } from '@/lib/api/client';
import type { Skill } from './types';

// The whole list (about 65 skills), sorted by category then name
export const getSkills = () => api.get<{ data: Skill[] }>('/skills');
