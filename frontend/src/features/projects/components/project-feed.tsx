'use client';

import Link from 'next/link';
import { useCallback, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Rocket, SearchX, TriangleAlert } from 'lucide-react';
import { Button, buttonStyles } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { cn } from '@/lib/utils';
import {
  CLEAR_FILTERS,
  countActiveFilters,
  parseFilters,
  toSearchParams,
  type ProjectFilters,
} from '../filters';
import { useProjects } from '../hooks';
import { ProjectCard } from './project-card';
import { ProjectFeedSkeleton } from './project-card-skeleton';
import { ProjectFiltersBar } from './project-filters';

export function ProjectFeed() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // The web address IS the filters
  const paramString = searchParams.toString();
  const filters = useMemo(() => parseFilters(new URLSearchParams(paramString)), [paramString]);
  const activeCount = countActiveFilters(filters);

  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } = useProjects(filters);

  // Change some filters: write the new address. Any change except the page goes back to page 1.
  const setFilters = useCallback(
    (patch: Partial<ProjectFilters>) => {
      const next = { ...filters, page: 1, ...patch };
      const query = toSearchParams(next).toString();
      router.push(query ? `${pathname}?${query}` : pathname, {
        scroll: patch.page !== undefined, // a new page starts at the top
      });
    },
    [filters, pathname, router]
  );

  let content;

  if (isPending) {
    content = <ProjectFeedSkeleton />;
  } else if (isError) {
    content = (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load the projects"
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
          title="No projects match your filters"
          description="Try fewer filters, or a different skill or domain."
          action={<Button onClick={() => setFilters(CLEAR_FILTERS)}>Clear filters</Button>}
        />
      ) : (
        <EmptyState
          icon={Rocket}
          title="No open projects yet"
          description="Be the first: describe your idea and the skills you need."
          action={
            <Link href="/projects/new" className={buttonStyles()}>
              Start a project
            </Link>
          }
        />
      );
  } else {
    const { meta } = data;
    content = (
      <>
        <p className="text-sm text-ink-muted" aria-live="polite">
          {meta.total} open {meta.total === 1 ? 'project' : 'projects'}
        </p>
        <ul
          aria-busy={isPlaceholderData}
          className={cn(
            'grid gap-4 transition-opacity md:grid-cols-2',
            isPlaceholderData && 'opacity-60'
          )}
        >
          {data.data.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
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
      <ProjectFiltersBar filters={filters} onChange={setFilters} />
      {content}
    </div>
  );
}
