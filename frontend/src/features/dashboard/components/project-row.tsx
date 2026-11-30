import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { buttonStyles } from '@/components/ui/button';
import { StageBadge, StatusBadge } from '@/features/projects/components/status-badges';
import type { MyProject } from '@/features/projects/types';

export function ProjectRow({ project }: { project: MyProject }) {
  const isLead = project.myRole === 'lead';

  return (
    <li>
      <Card interactive className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <Link
            href={`/projects/${project.id}`}
            className="block truncate font-display text-lg font-semibold hover:text-primary"
          >
            {project.title}
          </Link>
          <p className="mt-0.5 text-sm text-ink-muted">
            {isLead ? 'You lead this project' : `Led by ${project.owner.name}`} ·{' '}
            {project.memberCount} of {project.maxTeamSize} spots filled
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <StatusBadge status={project.status} />
            <StageBadge stage={project.stage} />
          </div>
        </div>

        {isLead && (
          <Link
            href={`/projects/${project.id}/manage`}
            className={buttonStyles({ variant: 'secondary', size: 'sm' })}
          >
            Manage
          </Link>
        )}
      </Card>
    </li>
  );
}
