'use client';

import { useCallback, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { SearchX, TriangleAlert, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { useMe } from '@/features/profile/hooks';
import { cn } from '@/lib/utils';
import {
  CLEAR_TALENT_FILTERS,
  countActiveTalentFilters,
  parseTalentFilters,
  toTalentSearchParams,
  type TalentFilters,
} from '../filters';
import { useTalent } from '../hooks';
import { TalentCard, TalentFeedSkeleton } from './talent-card';
import { TalentFiltersBar } from './talent-filters';

export function TalentFeed() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const me = useMe();

  // The web address IS the filters
  const paramString = searchParams.toString();
  const filters = useMemo(() => parseTalentFilters(new URLSearchParams(paramString)), [paramString]);
  const activeCount = countActiveTalentFilters(filters);

  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } = useTalent(filters);

  // Change some filters: write the new address. Any change except the page goes back to page 1.
  const setFilters = useCallback(
    (patch: Partial<TalentFilters>) => {
      const next = { ...filters, page: 1, ...patch };
      const query = toTalentSearchParams(next).toString();
      router.push(query ? `${pathname}?${query}` : pathname, {
        scroll: patch.page !== undefined, // a new page starts at the top
      });
    },
    [filters, pathname, router]
  );

  let content;

  if (isPending) {
    content = <TalentFeedSkeleton />;
  } else if (isError) {
    content = (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load the students"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  } else if (data.data.length === 0 && data.meta.total > 0) {
    // an address with a page number beyond the last page
    content = (
      <EmptyState
        icon={SearchX}
        title="That page does not exist"
        description="There are fewer results than that."
        action={<Button onClick={() => setFilters({ page: 1 })}>Go to the first page</Button>}
      />
    );
  } else if (data.data.length === 0) {
    content =
      activeCount > 0 ? (
        <EmptyState
          icon={SearchX}
          title="No students match your filters"
          description="Try fewer filters, or a different skill, major or college."
          action={<Button onClick={() => setFilters(CLEAR_TALENT_FILTERS)}>Clear filters</Button>}
        />
      ) : (
        <EmptyState
          icon={Users}
          title="No students here yet"
          description="Students appear here as they create their profiles."
        />
      );
  } else {
    const { meta } = data;
    content = (
      <>
        <p className="text-sm text-ink-muted" aria-live="polite">
          {meta.total} {meta.total === 1 ? 'student' : 'students'}
        </p>
        <ul
          aria-busy={isPlaceholderData}
          className={cn(
            'grid gap-4 transition-opacity md:grid-cols-2',
            isPlaceholderData && 'opacity-60'
          )}
        >
          {data.data.map((person) => (
            <li key={person.id}>
              <TalentCard person={person} isMe={person.id === me.data?.profile.id} />
            </li>
          ))}
        </ul>
        <Pagination
          page={meta.page}
          limit={meta.limit}
          total={meta.total}
          onPageChange={(page) => setFilters({ page })}
        />
      </>
    );
  }

  return (
    <div className="space-y-6">
      <TalentFiltersBar filters={filters} onChange={setFilters} />
      {content}
    </div>
  );
}
