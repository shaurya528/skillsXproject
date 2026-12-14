import { api, type Query } from '@/lib/api/client';
import type { Paginated } from '@/lib/api/types';
import type {
  ApplicationStatus,
  MyApplication,
  ProjectApplication,
  SubmittedApplication,
} from './types';

export const submitApplication = (projectId: string, message?: string) =>
  api.post<SubmittedApplication>(`/projects/${projectId}/applications`, message ? { message } : {});

export const listMyApplications = (query: Query) =>
  api.get<Paginated<MyApplication>>('/users/me/applications', { query });

// For the project lead: who applied to my project
export const listProjectApplications = (projectId: string, query: Query) =>
  api.get<Paginated<ProjectApplication>>(`/projects/${projectId}/applications`, { query });

// The lead accepts or rejects
export const decideApplication = (id: string, status: 'accepted' | 'rejected') =>
  api.patch<ProjectApplication>(`/applications/${id}/status`, { status });

// The applicant takes the application back
export const withdrawApplication = (id: string) =>
  api.patch<{ id: string; status: ApplicationStatus }>(`/applications/${id}/status`, {
    status: 'withdrawn',
  });
