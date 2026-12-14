import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  MyApplications,
  type ApplicationsTab,
} from '@/features/applications/components/my-applications';

export const metadata: Metadata = { title: 'My applications' };

type SearchParams = Promise<{ status?: string | string[] }>;

const TABS: ApplicationsTab[] = ['all', 'pending', 'accepted', 'rejected', 'withdrawn'];

// Reads ?status= inside Suspense, so the rest of the page can load at once
async function ApplicationsWithTab({ searchParams }: { searchParams: SearchParams }) {
  const { status } = await searchParams;
  const value = Array.isArray(status) ? status[0] : status;
  const initialTab = TABS.find((tab) => tab === value) ?? 'all';
  return <MyApplications initialTab={initialTab} />;
}

export default function ApplicationsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold">My applications</h1>
        <p className="mt-1 text-ink-muted">Follow the projects you asked to join.</p>
      </header>
      <Suspense fallback={<Skeleton className="h-64 rounded-xl" />}>
        <ApplicationsWithTab searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
