import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from '@/features/dashboard/hooks';
import {
  createProject,
  getProject,
  getProjectMembers,
  replaceRequiredSkills,
  searchProjects,
  updateProject,
} from './api';
import { toApiQuery, type ProjectFilters } from './filters';
import type { UpdateProjectPayload } from './schemas';
import type { Project } from './types';

export const projectKeys = {
  all: ['projects'] as const,
  lists: ['projects', 'list'] as const,
  list: (query: object) => ['projects', 'list', query] as const,
  detail: (id: string) => ['projects', 'detail', id] as const,
  members: (id: string) => ['projects', 'members', id] as const,
};

// The feed for these filters. While the next page loads, the previous one stays on screen.
export function useProjects(filters: ProjectFilters) {
  const query = toApiQuery(filters);
  return useQuery({
    queryKey: projectKeys.list(query),
    queryFn: () => searchProjects(query),
    placeholderData: keepPreviousData,
  });
}

export function useProject(id: string) {
  return useQuery({ queryKey: projectKeys.detail(id), queryFn: () => getProject(id) });
}

export function useProjectMembers(id: string) {
  return useQuery({ queryKey: projectKeys.members(id), queryFn: () => getProjectMembers(id) });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProject,
    onSuccess: (project) => {
      // the new project page can open at once, from the answer we already have
      queryClient.setQueryData(projectKeys.detail(project.id), project);
      // the feed and the dashboard now have one more project
      queryClient.invalidateQueries({ queryKey: projectKeys.lists });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
  });
}

export function useUpdateProject(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateProjectPayload) => updateProject(id, payload),
    onSuccess: (project) => {
      queryClient.setQueryData(projectKeys.detail(id), project);
      // the title may have changed in the feed and on the dashboard
      queryClient.invalidateQueries({ queryKey: projectKeys.lists });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
  });
}

export function useReplaceRequiredSkills(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (skillIds: string[]) => replaceRequiredSkills(id, skillIds),
    onSuccess: ({ requiredSkills }) => {
      queryClient.setQueryData<Project>(projectKeys.detail(id), (old) =>
        old ? { ...old, requiredSkills } : old
      );
      queryClient.invalidateQueries({ queryKey: projectKeys.lists });
    },
  });
}
