import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from '@/features/dashboard/hooks';
import { projectKeys } from '@/features/projects/hooks';
import { ApiError } from '@/lib/api/errors';
import {
  listMyInvitations,
  listProjectInvitations,
  respondToInvitation,
  sendInvitation,
} from './api';
import type { InvitationStatus } from './types';

export const invitationKeys = {
  all: ['invitations'] as const,
  mine: (query: object) => ['invitations', 'mine', query] as const,
  forProject: (projectId: string, query: object) =>
    ['invitations', 'project', projectId, query] as const,
};

export const INVITATIONS_PAGE_SIZE = 10;

// The invitations I received (all, or one status), one page at a time
export function useMyInvitations(status: InvitationStatus | undefined, page = 1) {
  const query = { status, page, limit: INVITATIONS_PAGE_SIZE };
  return useQuery({
    queryKey: invitationKeys.mine(query),
    queryFn: () => listMyInvitations(query),
    placeholderData: keepPreviousData,
  });
}

// The invitations I sent from one of my projects
export function useProjectInvitations(projectId: string, status: InvitationStatus, page = 1) {
  const query = { status, page, limit: INVITATIONS_PAGE_SIZE };
  return useQuery({
    queryKey: invitationKeys.forProject(projectId, query),
    queryFn: () => listProjectInvitations(projectId, query),
    placeholderData: keepPreviousData,
  });
}

export function useSendInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      projectId,
      inviteeId,
      message,
    }: {
      projectId: string;
      inviteeId: string;
      message?: string;
    }) => sendInvitation(projectId, inviteeId, message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: invitationKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    onError: (error) => {
      // A 409 (the project closed or filled up in the meantime): refresh my projects
      if (error instanceof ApiError && error.status === 409) {
        queryClient.invalidateQueries({ queryKey: projectKeys.all });
        queryClient.invalidateQueries({ queryKey: invitationKeys.all });
      }
    },
  });
}

// Accept, decline or cancel. Accepting also changes the team, so projects are refreshed too.
export function useRespondToInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'accepted' | 'declined' | 'cancelled' }) =>
      respondToInvitation(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: invitationKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    onError: (error) => {
      // A 409 ("already decided", "team is full"): show what really happened
      if (error instanceof ApiError && error.status === 409) {
        queryClient.invalidateQueries({ queryKey: invitationKeys.all });
        queryClient.invalidateQueries({ queryKey: projectKeys.all });
      }
    },
  });
}
