import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getMe, replaceMySkills, updateContact, updateProfile } from './api';
import type { MeResponse } from './types';

export const profileKeys = {
  me: ['me'] as const,
};

// The logged-in person. Every component that calls this shares one request.
export function useMe() {
  return useQuery({ queryKey: profileKeys.me, queryFn: getMe });
}

// After a save we put the server's answer straight into the shared cache,
// so the name in the top bar and on the dashboard changes at once
export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (profile) => {
      queryClient.setQueryData<MeResponse>(profileKeys.me, (old) =>
        old ? { ...old, profile } : old
      );
    },
  });
}

export function useUpdateContact() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateContact,
    onSuccess: (contact) => {
      queryClient.setQueryData<MeResponse>(profileKeys.me, (old) =>
        old ? { ...old, contact } : old
      );
    },
  });
}

export function useUpdateSkills() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: replaceMySkills,
    onSuccess: ({ skills }) => {
      queryClient.setQueryData<MeResponse>(profileKeys.me, (old) =>
        old ? { ...old, skills } : old
      );
    },
  });
}
