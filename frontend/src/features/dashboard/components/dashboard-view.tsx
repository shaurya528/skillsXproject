'use client';

import Link from 'next/link';
import { Compass, Hourglass, Inbox, Mail, Rocket, Send, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { useDashboard } from '@/features/dashboard/hooks';
import { ProjectsSection } from './projects-section';
import { StatCard } from './stat-card';

function DashboardSkeleton() {
  return (
    <div className="space-y-10" aria-hidden>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-[76px] rounded-xl" />
        ))}
      </div>
      <div className="space-y-3">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
    </div>
  );
}

export function DashboardView() {
  const { data, isPending, isError, refetch, isRefetching } = useDashboard();

  if (isPending) return <DashboardSkeleton />;

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load your dashboard"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  const unread = data.unreadNotifications;

  return (
    <div className="space-y-10">
      <section aria-label="At a glance">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Inbox}
            label="Applications to review"
            value={data.applications.receivedPending}
            href="#my-projects"
            needsAction
          />
          <StatCard
            icon={Mail}
            label="Invitations for you"
            value={data.invitations.receivedPending}
            href="/invitations?status=pending"
            needsAction
          />
          <StatCard
            icon={Hourglass}
            label="Your applications waiting"
            value={data.applications.sentPending}
            href="/applications?status=pending"
          />
          <StatCard
            icon={Send}
            label="Invitations you sent"
            value={data.invitations.sentPending}
            href="#my-projects"
          />
        </div>
        {unread > 0 && (
          <p className="mt-3 text-sm text-ink-muted">
            You have {unread} unread notification{unread === 1 ? '' : 's'}.{' '}
            <Link href="/notifications?filter=unread" className="font-medium text-primary hover:underline">
              View them
            </Link>
          </p>
        )}
      </section>

      <ProjectsSection
        id="my-projects"
        title="Projects you lead"
        total={data.ownedProjects.total}
        items={data.ownedProjects.items}
        empty={{
          icon: Rocket,
          title: 'You have not started a project yet',
          description: 'Describe your idea and the skills you need, and let the right people find it.',
          href: '/projects/new',
          label: 'Start a project',
        }}
      />

      <ProjectsSection
        id="joined-projects"
        title="Projects you joined"
        total={data.joinedProjects.total}
        items={data.joinedProjects.items}
        empty={{
          icon: Compass,
          title: 'You have not joined a project yet',
          description: 'Browse open projects and apply to the ones that match your skills.',
          href: '/projects',
          label: 'Discover projects',
        }}
      />
    </div>
  );
}
