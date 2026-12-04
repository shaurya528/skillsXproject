import type { Query } from '@/lib/api/client';
import { STAGES, type Stage } from './types';

export const PAGE_SIZE = 12;
export const MAX_SKILL_FILTERS = 10; // the backend accepts up to 10 skill ids

export type Sort = 'newest' | 'oldest';
export type SkillMatch = 'any' | 'all';

export interface ProjectFilters {
  q: string;
  domain: string;
  stage: Stage | '';
  skillIds: string[];
  skillMatch: SkillMatch;
  sort: Sort;
  page: number;
}

// Apply this patch to remove every filter (the sort order stays)
export const CLEAR_FILTERS: Partial<ProjectFilters> = {
  q: '',
  domain: '',
  stage: '',
  skillIds: [],
  skillMatch: 'any',
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Web address -> filters. Anything that makes no sense is ignored, so a
// hand-edited address can never break the page.
export function parseFilters(params: URLSearchParams): ProjectFilters {
  const stage = params.get('stage');
  const page = Number(params.get('page'));

  return {
    q: params.get('q')?.trim() ?? '',
    domain: params.get('domain')?.trim() ?? '',
    stage: STAGES.find((candidate) => candidate === stage) ?? '',
    skillIds: (params.get('skillIds') ?? '')
      .split(',')
      .map((id) => id.trim())
      .filter((id) => UUID.test(id))
      .slice(0, MAX_SKILL_FILTERS),
    skillMatch: params.get('skillMatch') === 'all' ? 'all' : 'any',
    sort: params.get('sort') === 'oldest' ? 'oldest' : 'newest',
    page: Number.isInteger(page) && page >= 1 ? page : 1,
  };
}

// Filters -> web address. Only values that differ from the default are written,
// so a plain feed is just /projects
export function toSearchParams(filters: ProjectFilters) {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.domain) params.set('domain', filters.domain);
  if (filters.stage) params.set('stage', filters.stage);
  if (filters.skillIds.length > 0) {
    params.set('skillIds', filters.skillIds.join(','));
    if (filters.skillMatch === 'all') params.set('skillMatch', 'all');
  }
  if (filters.sort !== 'newest') params.set('sort', filters.sort);
  if (filters.page > 1) params.set('page', String(filters.page));
  return params;
}

// Filters -> what the backend understands (empty values are dropped by the client)
export const toApiQuery = (filters: ProjectFilters): Query => ({
  q: filters.q,
  domain: filters.domain,
  stage: filters.stage,
  skillIds: filters.skillIds,
  skillMatch: filters.skillIds.length > 1 ? filters.skillMatch : undefined,
  sort: filters.sort,
  page: filters.page,
  limit: PAGE_SIZE,
});

export const countActiveFilters = (filters: ProjectFilters) =>
  [filters.q, filters.domain, filters.stage, filters.skillIds.length > 0].filter(Boolean).length;
