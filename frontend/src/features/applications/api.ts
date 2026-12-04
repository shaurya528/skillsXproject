import { api, type Query } from '@/lib/api/client';
import type { Paginated } from '@/lib/api/types';
import type { MyApplication, SubmittedApplication } from './types';

export const submitApplication = (projectId: string, message?: string) =>
  api.post<SubmittedApplication>(`/projects/${projectId}/applications`, message ? { message } : {});

export const listMyApplications = (query: Query) =>
  api.get<Paginated<MyApplication>>('/users/me/applications', { query });
