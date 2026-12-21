import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getUser, getUserContact, searchTalent } from './api';
import { toTalentApiQuery, type TalentFilters } from './filters';

export const talentKeys = {
  all: ['talent'] as const,
  list: (query: object) => ['talent', 'list', query] as const,
  detail: (id: string) => ['talent', 'detail', id] as const,
  contact: (id: string) => ['talent', 'contact', id] as const,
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

// Someone's private contact details. It is never kept: not cached, and asked again every time
// the page opens or the tab is focused, so access ends as soon as the team does.
export function useUserContact(id: string, enabled: boolean) {
  return useQuery({
    queryKey: talentKeys.contact(id),
    queryFn: () => getUserContact(id),
    enabled,
    staleTime: 0,
    gcTime: 0,
  });
}
