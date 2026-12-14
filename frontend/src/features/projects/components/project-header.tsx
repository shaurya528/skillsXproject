import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';
import type { Project } from '../types';
import { StageBadge, StatusBadge } from './status-badges';

export function ProjectHeader({ project }: { project: Project }) {
  const ownerDetails = [project.owner.major, project.owner.college].filter(Boolean).join(' · ');

  return (
    <header className="space-y-4">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1 text-sm font-medium text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Discover projects
      </Link>

      <div className="flex flex-wrap gap-2">
        <StatusBadge status={project.status} />
        <StageBadge stage={project.stage} />
        {project.domain && <Badge>{project.domain}</Badge>}
      </div>

      <h1 className="text-3xl font-bold leading-tight sm:text-4xl">{project.title}</h1>

      <div className="flex items-center gap-3">
        <Avatar name={project.owner.name} />
        <div className="text-sm">
          <p className="font-medium">
            Led by{' '}
            <Link
              href={`/users/${project.ownerId}`}
              className="hover:text-primary hover:underline"
            >
              {project.owner.name}
            </Link>
            {ownerDetails && <span className="font-normal text-ink-muted"> · {ownerDetails}</span>}
          </p>
          <p className="text-ink-muted">Posted {formatDate(project.createdAt)}</p>
        </div>
      </div>
    </header>
  );
}
