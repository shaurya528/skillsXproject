import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  MyInvitations,
  type InvitationsTab,
} from '@/features/invitations/components/my-invitations';

export const metadata: Metadata = { title: 'My invitations' };

type SearchParams = Promise<{ status?: string | string[] }>;

const TABS: InvitationsTab[] = ['all', 'pending', 'accepted', 'declined', 'cancelled'];

// Reads ?status= inside Suspense, so the rest of the page can load at once
async function InvitationsWithTab({ searchParams }: { searchParams: SearchParams }) {
  const { status } = await searchParams;
  const value = Array.isArray(status) ? status[0] : status;
  const initialTab = TABS.find((tab) => tab === value) ?? 'all';
  return <MyInvitations initialTab={initialTab} />;
}

export default function InvitationsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold">My invitations</h1>
        <p className="mt-1 text-ink-muted">Project leads who would like you on their team.</p>
      </header>
      <Suspense fallback={<Skeleton className="h-64 rounded-xl" />}>
        <InvitationsWithTab searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
