'use client';

import Link from 'next/link';
import { ArrowLeft, Lock, SearchX, TriangleAlert } from 'lucide-react';
import { Button, buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { ProjectApplications } from '@/features/applications/components/project-applications';
import { ProjectInvitations } from '@/features/invitations/components/project-invitations';
import { useMe } from '@/features/profile/hooks';
import { DeleteProjectCard } from '@/features/projects/components/delete-project-card';
import { ProjectDetailSkeleton } from '@/features/projects/components/project-detail-skeleton';
import { ProjectDetailsForm } from '@/features/projects/components/project-details-form';
import { RecruitmentCard } from '@/features/projects/components/recruitment-card';
import { RequiredSkillsForm } from '@/features/projects/components/required-skills-form';
import { StageBadge, StatusBadge } from '@/features/projects/components/status-badges';
import { TeamCard } from '@/features/projects/components/team-card';
import { useProject } from '@/features/projects/hooks';
import { ApiError } from '@/lib/api/errors';

export function ManagePage({ projectId }: { projectId: string }) {
  const me = useMe();
  const project = useProject(projectId);

  if (project.isPending || me.isPending) return <ProjectDetailSkeleton />;

  if (project.isError) {
    if (project.error instanceof ApiError && project.error.status === 404) {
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
          <Button onClick={() => project.refetch()} loading={project.isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  if (me.isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not check who you are"
        description="Check your connection and try again."
        action={
          <Button onClick={() => me.refetch()} loading={me.isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  const data = project.data;

  // Anyone can see a project, but only its lead can change it
  if (data.ownerId !== me.data.profile.id) {
    return (
      <EmptyState
        icon={Lock}
        title="Only the lead can manage this project"
        description="You can read the project page, but only its lead can change it."
        action={
          <Link href={`/projects/${data.id}`} className={buttonStyles()}>
            View the project
          </Link>
        }
      />
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <Link
          href={`/projects/${data.id}`}
          className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to the project
        </Link>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={data.status} />
          <StageBadge stage={data.stage} />
        </div>
        <h1 className="text-3xl font-bold leading-tight">Manage {data.title}</h1>
        <p className="text-ink-muted">
          Control recruiting, edit the details and the skills you are looking for.
        </p>
      </header>

      <section aria-label="Recruitment">
        <RecruitmentCard project={data} />
      </section>

      <section aria-label="Applications">
        <ProjectApplications project={data} />
      </section>

      <section aria-label="Invitations">
        <ProjectInvitations project={data} />
      </section>

      <section aria-label="Team">
        <TeamCard project={data} />
      </section>

      <section aria-labelledby="details-heading">
        <Card className="sm:p-6">
          <h2 id="details-heading" className="mb-5 text-xl font-semibold">
            Details
          </h2>
          <ProjectDetailsForm project={data} />
        </Card>
      </section>

      <section aria-labelledby="skills-heading">
        <Card className="sm:p-6">
          <h2 id="skills-heading" className="text-xl font-semibold">
            Skills you need
          </h2>
          <p className="mb-5 mt-1 text-sm text-ink-muted">
            Students find your project by these skills.
          </p>
          <RequiredSkillsForm project={data} />
        </Card>
      </section>

      <section aria-label="Delete project">
        <DeleteProjectCard project={data} />
      </section>
    </div>
  );
}
