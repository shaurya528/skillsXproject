import { useQuery } from '@tanstack/react-query';
import { getSkills } from './api';

export const skillKeys = {
  all: ['skills'] as const,
};

// The skills list hardly ever changes, so it stays fresh for 10 minutes
export function useSkills() {
  return useQuery({
    queryKey: skillKeys.all,
    queryFn: getSkills,
    select: (response) => response.data,
    staleTime: 10 * 60_000,
  });
}
