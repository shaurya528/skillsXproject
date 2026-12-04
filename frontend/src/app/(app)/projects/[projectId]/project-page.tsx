'use client';

import Link from 'next/link';
import { SearchX, TriangleAlert } from 'lucide-react';
import { Button, buttonStyles } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { ProjectApplyPanel } from '@/features/applications/components/project-apply-panel';
import { ProjectDetailSkeleton } from '@/features/projects/components/project-detail-skeleton';
import { ProjectHeader } from '@/features/projects/components/project-header';
import { ProjectOverview } from '@/features/projects/components/project-overview';
import { ProjectTeam } from '@/features/projects/components/project-team';
import { useProject } from '@/features/projects/hooks';
import { ApiError } from '@/lib/api/errors';

// This file brings the features together, so they do not need to know each other
export function ProjectPage({ projectId }: { projectId: string }) {
  const { data: project, isPending, isError, error, refetch, isRefetching } = useProject(projectId);

  if (isPending) return <ProjectDetailSkeleton />;

  if (isError) {
    // 404: the project does not exist, or it is closed and you are not part of it
    if (error instanceof ApiError && error.status === 404) {
      return (
        <EmptyState
          icon={SearchX}
          title="We could not find this project"
          description="It may have been closed, finished or removed."
          action={
            <Link href="/projects" className={buttonStyles()}>
              Discover projects
            </Link>
          }
        />
      );
    }
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load this project"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <article className="space-y-6">
      <ProjectHeader project={project} />

      {/* Reading order: action, details, team. On desktop the action and team sit on the right. */}
      <div className="space-y-6 lg:grid lg:grid-cols-3 lg:gap-x-8 lg:gap-y-6 lg:space-y-0">
        <div className="lg:col-start-3 lg:row-start-1">
          <ProjectApplyPanel project={project} />
        </div>
        <div className="lg:col-span-2 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ProjectOverview project={project} />
        </div>
        <div className="lg:col-start-3 lg:row-start-2">
          <ProjectTeam project={project} />
        </div>
      </div>
    </article>
  );
}
