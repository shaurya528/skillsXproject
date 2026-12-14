import type { Query } from '@/lib/api/client';
import type { SkillMatch } from '@/features/skills/types';

export const TALENT_PAGE_SIZE = 12;
export const MAX_TALENT_SKILL_FILTERS = 10; // the backend accepts up to 10 skill ids

export interface TalentFilters {
  q: string;
  major: string;
  college: string;
  skillIds: string[];
  skillMatch: SkillMatch;
  page: number;
}

// Apply this patch to remove every filter
export const CLEAR_TALENT_FILTERS: Partial<TalentFilters> = {
  q: '',
  major: '',
  college: '',
  skillIds: [],
  skillMatch: 'any',
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Web address -> filters. Anything that makes no sense is ignored.
export function parseTalentFilters(params: URLSearchParams): TalentFilters {
  const page = Number(params.get('page'));

  return {
    q: params.get('q')?.trim() ?? '',
    major: params.get('major')?.trim() ?? '',
    college: params.get('college')?.trim() ?? '',
    skillIds: (params.get('skillIds') ?? '')
      .split(',')
      .map((id) => id.trim())
      .filter((id) => UUID.test(id))
      .slice(0, MAX_TALENT_SKILL_FILTERS),
    skillMatch: params.get('skillMatch') === 'all' ? 'all' : 'any',
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

// Filters -> web address. Only values that differ from the default are written.
export function toTalentSearchParams(filters: TalentFilters) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.major) params.set('major', filters.major);
  if (filters.college) params.set('college', filters.college);
  if (filters.skillIds.length > 0) {
    params.set('skillIds', filters.skillIds.join(','));
    if (filters.skillMatch === 'all') params.set('skillMatch', 'all');
  }
  if (filters.page > 1) params.set('page', String(filters.page));
  return params;
}

// Filters -> what the backend understands (empty values are dropped by the client)
export const toTalentApiQuery = (filters: TalentFilters): Query => ({
  q: filters.q,
  major: filters.major,
  college: filters.college,
  skillIds: filters.skillIds,
  skillMatch: filters.skillIds.length > 1 ? filters.skillMatch : undefined,
  page: filters.page,
  limit: TALENT_PAGE_SIZE,
});

export const countActiveTalentFilters = (filters: TalentFilters) =>
  [filters.q, filters.major, filters.college, filters.skillIds.length > 0].filter(Boolean).length;
