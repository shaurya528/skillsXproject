import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { searchTalent, getUser } from './api';
import { toTalentApiQuery, type TalentFilters } from './filters';

export const talentKeys = {
  all: ['talent'] as const,
  list: (query: object) => ['talent', 'list', query] as const,
  detail: (id: string) => ['talent', 'detail', id] as const,
};

// The talent feed for these filters. The previous page stays on screen while the next loads.
export function useTalent(filters: TalentFilters) {
  const query = toTalentApiQuery(filters);
  return useQuery({
    queryKey: talentKeys.list(query),
    queryFn: () => searchTalent(query),
    placeholderData: keepPreviousData,
  });
}

// One person's public profile
export function useUser(id: string) {
  return useQuery({ queryKey: talentKeys.detail(id), queryFn: () => getUser(id) });
}
