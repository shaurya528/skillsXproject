'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FileText, TriangleAlert } from 'lucide-react';
import { Button, buttonStyles } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { TabPanel, Tabs } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useMyApplications } from '../hooks';
import type { ApplicationStatus } from '../types';
import { MyApplicationCard } from './my-application-card';

export type ApplicationsTab = 'all' | ApplicationStatus;

const TABS: { value: ApplicationsTab; label: string; empty: string }[] = [
  { value: 'all', label: 'All', empty: 'You have not applied to any project yet.' },
  { value: 'pending', label: 'Pending', empty: 'No application is waiting for an answer.' },
  { value: 'accepted', label: 'Accepted', empty: 'You have not been accepted yet.' },
  { value: 'rejected', label: 'Rejected', empty: 'No application was rejected.' },
  { value: 'withdrawn', label: 'Withdrawn', empty: 'You have not withdrawn any application.' },
];

function ApplicationsList({ tab }: { tab: ApplicationsTab }) {
  const [page, setPage] = useState(1);
  const status = tab === 'all' ? undefined : tab;
  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } = useMyApplications(
    status,
    page
  );

  // The last card on a page left this tab (for example it was withdrawn): back to page 1
  useEffect(() => {
    if (data && data.data.length === 0 && data.meta.total > 0 && page > 1) setPage(1);
  }, [data, page]);

  if (isPending) {
    return (
      <div className="space-y-3" aria-hidden>
        <Skeleton className="h-44 rounded-xl" />
        <Skeleton className="h-44 rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load your applications"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  if (data.data.length === 0) {
    return (
      <EmptyState
        icon={FileText}
        title="Nothing here"
        description={TABS.find((item) => item.value === tab)?.empty}
        action={
          tab === 'all' || tab === 'pending' ? (
            <Link href="/projects" className={buttonStyles()}>
              Discover projects
            </Link>
          ) : undefined
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      <ul
        aria-busy={isPlaceholderData}
        className={cn('space-y-3 transition-opacity', isPlaceholderData && 'opacity-60')}
      >
        {data.data.map((application) => (
          <MyApplicationCard key={application.id} application={application} />
        ))}
      </ul>
      <Pagination
        page={data.meta.page}
        limit={data.meta.limit}
        total={data.meta.total}
        onPageChange={setPage}
      />
    </div>
  );
}

export function MyApplications({ initialTab }: { initialTab: ApplicationsTab }) {
  const [tab, setTab] = useState<ApplicationsTab>(initialTab);

  function onTabChange(value: string) {
    setTab(value as ApplicationsTab);
    // keep the address in step with the tab, so it can be shared or reloaded
    window.history.replaceState(
      null,
      '',
      value === 'all' ? window.location.pathname : `?status=${value}`
    );
  }

  return (
    <Tabs items={TABS} value={tab} onValueChange={onTabChange}>
      {TABS.map((item) => (
        <TabPanel key={item.value} value={item.value}>
          <ApplicationsList tab={item.value} />
        </TabPanel>
      ))}
    </Tabs>
  );
}
