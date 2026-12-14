'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Send, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button, buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { TabPanel, Tabs } from '@/components/ui/tabs';
import { SkillChip } from '@/features/skills/components/skill-chip';
import type { Project } from '@/features/projects/types';
import { ApiError } from '@/lib/api/errors';
import { cn, formatDate } from '@/lib/utils';
import { useProjectInvitations, useRespondToInvitation } from '../hooks';
import type { InvitationStatus, ProjectInvitation } from '../types';
import { InvitationStatusBadge } from './invitation-status-badge';

const TABS: { value: InvitationStatus; label: string; empty: string }[] = [
  {
    value: 'pending',
    label: 'Pending',
    empty: 'Invite students from their profile. They stay here until they answer.',
  },
  { value: 'accepted', label: 'Accepted', empty: 'Nobody has accepted yet.' },
  { value: 'declined', label: 'Declined', empty: 'Nobody has declined.' },
  { value: 'cancelled', label: 'Cancelled', empty: 'You have not cancelled any invitation.' },
];

const MAX_SKILLS = 6;

function InviteeCard({
  invitation,
  onCancel,
}: {
  invitation: ProjectInvitation;
  onCancel: (invitation: ProjectInvitation) => void;
}) {
  const invitee = invitation.invitee;
  const name = invitee?.name ?? 'Unknown student';
  const details = [invitee?.major, invitee?.college].filter(Boolean).join(' · ');
  const skills = invitee?.skills ?? [];

  return (
    <li>
      <Card>
        <div className="flex items-start gap-3">
          <Avatar name={name} />
          <div className="min-w-0 flex-1">
            {invitee ? (
              <Link
                href={`/users/${invitee.id}`}
                className="block truncate font-semibold hover:text-primary hover:underline"
              >
                {name}
              </Link>
            ) : (
              <p className="truncate font-semibold">{name}</p>
            )}
            {details && <p className="truncate text-sm text-ink-muted">{details}</p>}
            <p className="text-xs text-ink-muted">Invited {formatDate(invitation.createdAt)}</p>
          </div>
          <InvitationStatusBadge status={invitation.status} />
        </div>

        {skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.slice(0, MAX_SKILLS).map((skill) => (
              <SkillChip key={skill.id} skill={skill} />
            ))}
            {skills.length > MAX_SKILLS && <Badge>+{skills.length - MAX_SKILLS} more</Badge>}
          </div>
        )}

        {invitation.message ? (
          <blockquote className="mt-3 whitespace-pre-line rounded-lg bg-surface-muted px-3 py-2 text-sm">
            {invitation.message}
          </blockquote>
        ) : (
          <p className="mt-3 text-sm italic text-ink-muted">You sent no message.</p>
        )}

        {invitation.status === 'pending' && (
          <div className="mt-4 border-t border-border pt-4">
            <Button
              variant="secondary"
              onClick={() => onCancel(invitation)}
              aria-label={`Cancel the invitation to ${name}`}
            >
              Cancel invitation
            </Button>
          </div>
        )}
      </Card>
    </li>
  );
}

function InvitationsList({ project, status }: { project: Project; status: InvitationStatus }) {
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState<ProjectInvitation | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } =
    useProjectInvitations(project.id, status, page);
  const respond = useRespondToInvitation();

  // The last card on a page left this tab: back to page 1
  useEffect(() => {
    if (data && data.data.length === 0 && data.meta.total > 0 && page > 1) setPage(1);
  }, [data, page]);

  function close() {
    if (respond.isPending) return;
    setTarget(null);
    setError(null);
  }

  async function onConfirm() {
    if (!target) return;
    setError(null);
    try {
      await respond.mutateAsync({ id: target.id, status: 'cancelled' });
      toast.success('Invitation cancelled');
      setTarget(null);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  if (isPending) {
    return (
      <div className="space-y-3" aria-hidden>
        <Skeleton className="h-36 rounded-xl" />
        <Skeleton className="h-36 rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load the invitations"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  if (data.data.length === 0) {
    return (
      <EmptyState
        icon={Send}
        title="Nothing here"
        description={TABS.find((tab) => tab.value === status)?.empty}
      />
    );
  }

  return (
    <div className="space-y-4">
      <ul
        aria-busy={isPlaceholderData}
        className={cn('space-y-3 transition-opacity', isPlaceholderData && 'opacity-60')}
      >
        {data.data.map((invitation) => (
          <InviteeCard key={invitation.id} invitation={invitation} onCancel={setTarget} />
        ))}
      </ul>

      <Pagination
        page={data.meta.page}
        limit={data.meta.limit}
        total={data.meta.total}
        onPageChange={setPage}
      />

      <ConfirmDialog
        open={target !== null}
        onClose={close}
        onConfirm={onConfirm}
        title={`Cancel the invitation to ${target?.invitee?.name ?? 'this student'}?`}
        description="They are notified. You can invite them again later."
        confirmLabel="Cancel invitation"
        variant="danger"
        loading={respond.isPending}
        error={error}
      />
    </div>
  );
}

export function ProjectInvitations({ project }: { project: Project }) {
  const [tab, setTab] = useState<InvitationStatus>('pending');

  // the same request as the Pending tab, so it is only made once
  const pending = useProjectInvitations(project.id, 'pending');

  const items = TABS.map((item) => ({
    value: item.value,
    label: item.label,
    count: item.value === 'pending' ? pending.data?.meta.total : undefined,
  }));

  return (
    <Card className="sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Invitations</h2>
        <Link href="/talent" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
          Find students to invite
        </Link>
      </div>
      <Tabs items={items} value={tab} onValueChange={(value) => setTab(value as InvitationStatus)}>
        {TABS.map((item) => (
          <TabPanel key={item.value} value={item.value}>
            <InvitationsList project={project} status={item.value} />
          </TabPanel>
        ))}
      </Tabs>
    </Card>
  );
}
