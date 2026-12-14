'use client';

import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useProjectMembers } from '../hooks';
import type { Project } from '../types';

export function ProjectTeam({ project }: { project: Project }) {
  const { data, isPending, isError } = useProjectMembers(project.id);

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Team</h2>
        <Badge>
          {project.memberCount} of {project.maxTeamSize}
        </Badge>
      </div>

      {isPending ? (
        <div className="space-y-3" aria-hidden>
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
      ) : isError ? (
        <p className="text-sm text-ink-muted">We could not load the team.</p>
      ) : (
        <ul className="space-y-3">
          {data.data.map((member) => (
            <li key={member.userId} className="flex items-center gap-3">
              <Avatar name={member.name} size="sm" />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/users/${member.userId}`}
                  className="block truncate text-sm font-medium hover:text-primary hover:underline"
                >
                  {member.name}
                </Link>
                {member.major && <p className="truncate text-xs text-ink-muted">{member.major}</p>}
              </div>
              {member.role === 'lead' && <Badge tone="primary">Lead</Badge>}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 border-t border-border pt-3 text-sm text-ink-muted">
        {project.openSlots === 0
          ? 'The team is full.'
          : `${project.openSlots} ${project.openSlots === 1 ? 'spot' : 'spots'} open`}
      </p>
    </Card>
  );
}
