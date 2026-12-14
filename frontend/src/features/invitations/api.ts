import { api, type Query } from '@/lib/api/client';
import type { Paginated } from '@/lib/api/types';
import type { InvitationAnswer, MyInvitation, ProjectInvitation } from './types';

export const sendInvitation = (projectId: string, inviteeId: string, message?: string) =>
  api.post<InvitationAnswer>(`/projects/${projectId}/invitations`, {
    inviteeId,
    ...(message ? { message } : {}),
  });

// For the project lead: who I invited
export const listProjectInvitations = (projectId: string, query: Query) =>
  api.get<Paginated<ProjectInvitation>>(`/projects/${projectId}/invitations`, { query });

// For the invited person: my invitations
export const listMyInvitations = (query: Query) =>
  api.get<Paginated<MyInvitation>>('/users/me/invitations', { query });

// The invited person accepts or declines, the lead cancels
export const respondToInvitation = (id: string, status: 'accepted' | 'declined' | 'cancelled') =>
  api.patch<InvitationAnswer>(`/invitations/${id}/status`, { status });
