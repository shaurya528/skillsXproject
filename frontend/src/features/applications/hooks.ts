import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from '@/features/dashboard/hooks';
import { projectKeys } from '@/features/projects/hooks';
import { ApiError } from '@/lib/api/errors';
import { listMyApplications, submitApplication } from './api';

export const applicationKeys = {
  all: ['applications'] as const,
  mine: (query: object) => ['applications', 'mine', query] as const,
};

const PENDING_QUERY = { status: 'pending', limit: 50 };

// My pending application for one project, or null when there is none
export function usePendingApplicationFor(projectId: string) {
  return useQuery({
    queryKey: applicationKeys.mine(PENDING_QUERY),
    queryFn: () => listMyApplications(PENDING_QUERY),
    select: (response) => response.data.find((application) => application.projectId === projectId) ?? null,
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
