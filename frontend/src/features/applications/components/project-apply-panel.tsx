'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { Clock, Crown, Lock, Send, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button, buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useMe } from '@/features/profile/hooks';
import { LeaveTeamButton } from '@/features/projects/components/leave-team-button';
import { useProjectMembers } from '@/features/projects/hooks';
import type { Project, ProjectStatus } from '@/features/projects/types';
import { cn } from '@/lib/utils';
import { usePendingApplicationFor } from '../hooks';
import { ApplyDialog } from './apply-dialog';
import { WithdrawButton } from './withdraw-button';

// What to say when the project is not recruiting
const NOT_OPEN_TEXT: Record<ProjectStatus, string> = {
  'Looking for Members': '',
  Closed: 'The lead has paused recruiting. Check back later.',
  'Team Formed': 'The team is already formed.',
  'In Progress': 'The team is already at work on this project.',
  Completed: 'This project has finished.',
  Archived: 'This project has ended.',
};

function PanelHeading({ icon: Icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-semibold">
      <Icon className="h-5 w-5 text-primary" aria-hidden />
      {children}
    </h2>
  );
}

export function ProjectApplyPanel({ project }: { project: Project }) {
  const me = useMe();
  const members = useProjectMembers(project.id);
  const pending = usePendingApplicationFor(project.id);
  const [applyOpen, setApplyOpen] = useState(false);

  // Wait for all three, so the button never flashes "Apply" and then changes
  if (me.isPending || members.isPending || pending.isPending) {
    return (
      <Card aria-hidden className="space-y-3">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-12 w-full rounded-lg" />
      </Card>
    );
  }

  if (me.isError || members.isError || pending.isError) {
    return (
      <Card>
        <p className="text-sm text-ink-muted">We could not check your status for this project.</p>
        <Button
          variant="secondary"
          className="mt-3"
          onClick={() => {
            me.refetch();
            members.refetch();
            pending.refetch();
          }}
        >
          Try again
        </Button>
      </Card>
    );
  }

  const myId = me.data.profile.id;
  const isOwner = project.ownerId === myId;
  const isMember = members.data.data.some((member) => member.userId === myId);
  const application = pending.data;

  if (isOwner) {
    return (
      <Card>
        <PanelHeading icon={Crown}>This is your project</PanelHeading>
        <p className="mt-2 text-sm text-ink-muted">Review applications and manage your team.</p>
        <Link
          href={`/projects/${project.id}/manage`}
          className={cn(buttonStyles({ size: 'lg' }), 'mt-4 w-full')}
        >
          Manage project
        </Link>
      </Card>
    );
  }

  if (isMember) {
    return (
      <Card>
        <PanelHeading icon={Users}>You are on this team</PanelHeading>
        <p className="mt-2 text-sm text-ink-muted">You joined this project. Welcome aboard.</p>
        <LeaveTeamButton project={project} userId={myId} />
      </Card>
    );
  }

  if (application) {
    return (
      <Card>
        <PanelHeading icon={Clock}>Application sent</PanelHeading>
        <div className="mt-2">
          <Badge tone="warning">Pending</Badge>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          The lead will review it, and you will get a notification with the answer.
        </p>
        <Link
          href="/applications"
          className={cn(buttonStyles({ variant: 'secondary' }), 'mt-4 w-full')}
        >
          View my applications
        </Link>
        <WithdrawButton
          applicationId={application.id}
          projectTitle={project.title}
          variant="ghost"
          className="mt-2 w-full"
        />
      </Card>
    );
  }

  if (project.status !== 'Looking for Members') {
    return (
      <Card>
        <PanelHeading icon={Lock}>Not accepting applications</PanelHeading>
        <p className="mt-2 text-sm text-ink-muted">{NOT_OPEN_TEXT[project.status]}</p>
      </Card>
    );
  }

  if (project.openSlots === 0) {
    return (
      <Card>
        <PanelHeading icon={Lock}>The team is full</PanelHeading>
        <p className="mt-2 text-sm text-ink-muted">There is no free spot right now.</p>
      </Card>
    );
  }

  return (
    <Card>
      <PanelHeading icon={Send}>Join this project</PanelHeading>
      <p className="mt-2 text-sm text-ink-muted">
        {project.openSlots} {project.openSlots === 1 ? 'spot is' : 'spots are'} open. Send a short
        message to the lead.
      </p>
      <Button size="lg" className="mt-4 w-full" onClick={() => setApplyOpen(true)}>
        Apply to join
      </Button>
      <ApplyDialog
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        projectId={project.id}
        projectTitle={project.title}
      />
    </Card>
  );
}
