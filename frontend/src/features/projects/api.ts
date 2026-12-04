import { api, type Query } from '@/lib/api/client';
import type { Paginated } from '@/lib/api/types';
import type { Skill } from '@/features/skills/types';
import type { CreateProjectPayload, UpdateProjectPayload } from './schemas';
import type { Member, Project } from './types';

// The feed: only projects that are open for recruiting
export const searchProjects = (query: Query) =>
  api.get<Paginated<Project>>('/projects', { query });

export const getProject = (id: string) => api.get<Project>(`/projects/${id}`);

// A team has at most 20 people, so one page of 50 holds everyone
export const getProjectMembers = (id: string) =>
  api.get<Paginated<Member>>(`/projects/${id}/members`, { query: { limit: 50 } });

export const createProject = (payload: CreateProjectPayload) =>
  api.post<Project>('/projects', payload);

export const updateProject = (id: string, payload: UpdateProjectPayload) =>
  api.patch<Project>(`/projects/${id}`, payload);

// Replaces ALL the required skills with exactly this list
export const replaceRequiredSkills = (id: string, skillIds: string[]) =>
  api.put<{ requiredSkills: Skill[] }>(`/projects/${id}/required-skills`, { skillIds });
