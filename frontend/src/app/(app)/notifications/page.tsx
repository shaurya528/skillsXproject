import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { NotificationsView } from '@/features/notifications/components/notifications-view';

export const metadata: Metadata = { title: 'Notifications' };

type SearchParams = Promise<{ filter?: string | string[] }>;

// Reads ?filter= inside Suspense, so the rest of the page can load at once
async function NotificationsWithTab({ searchParams }: { searchParams: SearchParams }) {
  const { filter } = await searchParams;
  const value = Array.isArray(filter) ? filter[0] : filter;
  return <NotificationsView initialTab={value === 'unread' ? 'unread' : 'all'} />;
}

export default function NotificationsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Notifications</h1>
        <p className="mt-1 text-ink-muted">What happened with your projects, applications and invitations.</p>
      </header>
      <Suspense fallback={<Skeleton className="h-64 rounded-xl" />}>
        <NotificationsWithTab searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
