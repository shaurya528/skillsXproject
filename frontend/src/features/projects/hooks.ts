import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from '@/features/dashboard/hooks';
import { ApiError } from '@/lib/api/errors';
import type { Query } from '@/lib/api/client';
import {
  changeProjectStatus,
  createProject,
  deleteProject,
  getProject,
  getProjectMembers,
  removeMember,
  replaceRequiredSkills,
  searchProjects,
  updateProject,
  listMyProjects
} from './api';
import { toApiQuery, type ProjectFilters } from './filters';
import type { UpdateProjectPayload } from './schemas';
import type { Project, ProjectStatus } from './types';

export const projectKeys = {
  all: ['projects'] as const,
  lists: ['projects', 'list'] as const,
  list: (query: object) => ['projects', 'list', query] as const,
  detail: (id: string) => ['projects', 'detail', id] as const,
  members: (id: string) => ['projects', 'members', id] as const,
  mine: (query: object) => ['projects', 'mine', query] as const,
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

export function useChangeProjectStatus(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (status: ProjectStatus) => changeProjectStatus(id, status),
    onSuccess: (project) => {
      queryClient.setQueryData(projectKeys.detail(id), project);
      // the feed shows only open projects, and the dashboard shows each project's status
      queryClient.invalidateQueries({ queryKey: projectKeys.lists });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    onError: (error) => {
      // A 409 means the page was out of date (the status had already changed,
      // for example in another tab): fetch the real status
      if (error instanceof ApiError && error.status === 409) {
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(id) });
      }
    },
  });
}

export function useDeleteProject(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteProject(id),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: projectKeys.detail(id) });
      queryClient.removeQueries({ queryKey: projectKeys.members(id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
  });
}

export function useRemoveMember(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => removeMember(projectId, userId),
    onSuccess: () => {
      // the team, the number of free spots and the feed card all changed
      queryClient.invalidateQueries({ queryKey: projectKeys.members(projectId) });
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
    },
    onError: (error) => {
      // The person was already gone (404), or cannot be removed (409): show the real team
      if (error instanceof ApiError && (error.status === 404 || error.status === 409)) {
        queryClient.invalidateQueries({ queryKey: projectKeys.members(projectId) });
      }
    },
  });
}

// The projects I lead or joined, for example to choose one to invite someone to
export function useMyProjects(query: Query) {
  return useQuery({ queryKey: projectKeys.mine(query), queryFn: () => listMyProjects(query) });
}
