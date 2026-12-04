import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ProjectFeedSkeleton } from '@/features/projects/components/project-card-skeleton';
import { ProjectFeed } from '@/features/projects/components/project-feed';

export const metadata: Metadata = { title: 'Discover projects' };

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Discover projects</h1>
        <p className="mt-1 text-ink-muted">Find a team that needs your skills.</p>
      </header>
      {/* the feed reads the web address, so it must sit inside Suspense */}
      <Suspense fallback={<ProjectFeedSkeleton />}>
        <ProjectFeed />
      </Suspense>
    </div>
  );
}
