import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from '@/features/dashboard/hooks';
import { projectKeys } from '@/features/projects/hooks';
import { ApiError } from '@/lib/api/errors';
import {
  decideApplication,
  listMyApplications,
  listProjectApplications,
  submitApplication,
  withdrawApplication,
} from './api';
import type { ApplicationStatus } from './types';

export const applicationKeys = {
  all: ['applications'] as const,
  mine: (query: object) => ['applications', 'mine', query] as const,
  forProject: (projectId: string, query: object) =>
    ['applications', 'project', projectId, query] as const,
};

const PENDING_QUERY = { status: 'pending', limit: 50 };
export const APPLICATIONS_PAGE_SIZE = 10;
export const MY_APPLICATIONS_PAGE_SIZE = 10;

// My pending application for one project, or null when there is none
export function usePendingApplicationFor(projectId: string) {
  return useQuery({
    queryKey: applicationKeys.mine(PENDING_QUERY),
    queryFn: () => listMyApplications(PENDING_QUERY),
    select: (response) => response.data.find((application) => application.projectId === projectId) ?? null,
  });
}

// All my applications (or one status), one page at a time
export function useMyApplications(status: ApplicationStatus | undefined, page = 1) {
  const query = { status, page, limit: MY_APPLICATIONS_PAGE_SIZE };
  return useQuery({
    queryKey: applicationKeys.mine(query),
    queryFn: () => listMyApplications(query),
    placeholderData: keepPreviousData,
  });
}

export function useSubmitApplication(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message?: string) => submitApplication(projectId, message),
    onSuccess: () => {
      // my applications changed, and so did the numbers on my dashboard
      queryClient.invalidateQueries({ queryKey: applicationKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    onError: (error) => {
      // A 409 means the page was out of date (an application already exists, the project
      // closed, I am already on the team): refresh what the page shows
      if (error instanceof ApiError && error.status === 409) {
        queryClient.invalidateQueries({ queryKey: applicationKeys.all });
        queryClient.invalidateQueries({ queryKey: projectKeys.all });
      }
    },
  });
}

export function useWithdrawApplication() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: withdrawApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: applicationKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    onError: (error) => {
      // A 409: the lead decided in the meantime. Show what really happened.
      if (error instanceof ApiError && error.status === 409) {
        queryClient.invalidateQueries({ queryKey: applicationKeys.all });
        queryClient.invalidateQueries({ queryKey: projectKeys.all });
      }
    },
  });
}

// The applications to one of my projects, filtered by status, one page at a time
export function useProjectApplications(projectId: string, status: ApplicationStatus, page = 1) {
  const query = { status, page, limit: APPLICATIONS_PAGE_SIZE };
  return useQuery({
    queryKey: applicationKeys.forProject(projectId, query),
    queryFn: () => listProjectApplications(projectId, query),
    placeholderData: keepPreviousData,
  });
}

export function useDecideApplication(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'accepted' | 'rejected' }) =>
      decideApplication(id, status),
    onSuccess: () => {
      // the lists, and (for an accepted one) the team, the free spots and the status
      queryClient.invalidateQueries({ queryKey: applicationKeys.all });
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) });
      queryClient.invalidateQueries({ queryKey: projectKeys.members(projectId) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    onError: (error) => {
      // A 409 ("already decided", "team is full"): the page was out of date, show the real state
      if (error instanceof ApiError && error.status === 409) {
        queryClient.invalidateQueries({ queryKey: applicationKeys.all });
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) });
        queryClient.invalidateQueries({ queryKey: projectKeys.members(projectId) });
      }
    },
  });
}
