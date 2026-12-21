'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Mail, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { Button, buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { TabPanel, Tabs } from '@/components/ui/tabs';
import { StageBadge, StatusBadge } from '@/features/projects/components/status-badges';
import { ApiError } from '@/lib/api/errors';
import { cn, formatDate } from '@/lib/utils';
import { useMyInvitations, useRespondToInvitation } from '../hooks';
import type { InvitationStatus, MyInvitation } from '../types';
import { InvitationStatusBadge } from './invitation-status-badge';

export type InvitationsTab = 'all' | InvitationStatus;

const TABS: { value: InvitationsTab; label: string; empty: string }[] = [
  { value: 'all', label: 'All', empty: 'Nobody has invited you to a project yet.' },
  { value: 'pending', label: 'Pending', empty: 'No invitation is waiting for your answer.' },
  { value: 'accepted', label: 'Accepted', empty: 'You have not accepted any invitation.' },
  { value: 'declined', label: 'Declined', empty: 'You have not declined any invitation.' },
  { value: 'cancelled', label: 'Cancelled', empty: 'No invitation was cancelled.' },
];

// What each status means for the invited person
const STATUS_TEXT: Record<InvitationStatus, string> = {
  pending: 'Waiting for your answer.',
  accepted: 'You joined this team.',
  declined: 'You declined this invitation.',
  cancelled: 'The lead cancelled this invitation.',
};

interface Answer {
  invitation: MyInvitation;
  status: 'accepted' | 'declined';
}

function MyInvitationCard({
  invitation,
  onAnswer,
}: {
  invitation: MyInvitation;
  onAnswer: (answer: Answer) => void;
}) {
  const project = invitation.project;
  const title = project?.title ?? 'a project';

  return (
    <li>
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {project ? (
              <Link
                href={`/projects/${project.id}`}
                className="block truncate font-display text-lg font-semibold hover:text-primary"
              >
                {project.title}
              </Link>
            ) : (
              <p className="font-display text-lg font-semibold">This project is no longer available</p>
            )}
            {invitation.inviter && (
              <p className="mt-0.5 truncate text-sm text-ink-muted">
                Invited by{' '}
                <Link
                  href={`/users/${invitation.inviter.id}`}
                  className="hover:text-primary hover:underline"
                >
                  {invitation.inviter.name}
                </Link>
              </p>
            )}
          </div>
          <InvitationStatusBadge status={invitation.status} />
        </div>

        {project && (
          <div className="mt-3 flex flex-wrap gap-2">
            <StatusBadge status={project.status} />
            <StageBadge stage={project.stage} />
          </div>
        )}

        <p className="mt-3 text-sm text-ink-muted">{STATUS_TEXT[invitation.status]}</p>

        {invitation.message && (
          <div className="mt-3">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Their message
            </p>
            <blockquote className="mt-1 whitespace-pre-line rounded-lg bg-surface-muted px-3 py-2 text-sm">
              {invitation.message}
            </blockquote>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-xs text-ink-muted">
            Invited {formatDate(invitation.createdAt)}
            {invitation.status !== 'pending' && ` · Updated ${formatDate(invitation.updatedAt)}`}
          </p>
          <div className="flex flex-wrap gap-2">
            {invitation.status === 'pending' && (
              <>
                <Button
                  size="sm"
                  onClick={() => onAnswer({ invitation, status: 'accepted' })}
                  aria-label={`Accept the invitation to ${title}`}
                >
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => onAnswer({ invitation, status: 'declined' })}
                  aria-label={`Decline the invitation to ${title}`}
                >
                  Decline
                </Button>
              </>
            )}
            {project && (
              <Link
                href={`/projects/${project.id}`}
                className={buttonStyles({ variant: 'ghost', size: 'sm' })}
              >
                View project
              </Link>
            )}
          </div>
        </div>
      </Card>
    </li>
  );
}

function InvitationsList({ tab }: { tab: InvitationsTab }) {
  const [page, setPage] = useState(1);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState<string | null>(null);

  const status = tab === 'all' ? undefined : tab;
  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } = useMyInvitations(
    status,
    page
  );
  const respond = useRespondToInvitation();

  // The last card on a page left this tab: back to page 1
  useEffect(() => {
    if (data && data.data.length === 0 && data.meta.total > 0 && page > 1) setPage(1);
  }, [data, page]);

  function close() {
    if (respond.isPending) return;
    setAnswer(null);
    setError(null);
  }

  async function onConfirm() {
    if (!answer) return;
    setError(null);
    try {
      await respond.mutateAsync({ id: answer.invitation.id, status: answer.status });
      const title = answer.invitation.project?.title ?? 'the project';
      toast.success(
        answer.status === 'accepted' ? `You joined ${title}` : 'Invitation declined',
        answer.status === 'accepted'
          ? { description: 'The lead\u2019s contact details are now visible on their profile.' }
          : undefined
      );
      setAnswer(null);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  if (isPending) {
    return (
      <div className="space-y-3" aria-hidden>
        <Skeleton className="h-44 rounded-xl" />
        <Skeleton className="h-44 rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load your invitations"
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
        icon={Mail}
        title="Nothing here"
        description={TABS.find((item) => item.value === tab)?.empty}
      />
    );
  }

  const title = answer?.invitation.project?.title ?? 'this project';

  return (
    <div className="space-y-4">
      <ul
        aria-busy={isPlaceholderData}
        className={cn('space-y-3 transition-opacity', isPlaceholderData && 'opacity-60')}
      >
        {data.data.map((invitation) => (
          <MyInvitationCard key={invitation.id} invitation={invitation} onAnswer={setAnswer} />
        ))}
      </ul>

      <Pagination
        page={data.meta.page}
        limit={data.meta.limit}
        total={data.meta.total}
        onPageChange={setPage}
      />

      <ConfirmDialog
        open={answer !== null}
        onClose={close}
        onConfirm={onConfirm}
        title={answer?.status === 'accepted' ? `Join ${title}?` : 'Decline this invitation?'}
        description={
          answer?.status === 'accepted'
            ? 'You join the team and the lead is notified. You will see each other\u2019s contact details.'
            : 'The lead is notified. They can invite you again later.'
        }
        confirmLabel={answer?.status === 'accepted' ? 'Accept invitation' : 'Decline'}
        variant={answer?.status === 'accepted' ? 'primary' : 'danger'}
        loading={respond.isPending}
        error={error}
      />
    </div>
  );
}

export function MyInvitations({ initialTab }: { initialTab: InvitationsTab }) {
  const [tab, setTab] = useState<InvitationsTab>(initialTab);

  function onTabChange(value: string) {
    setTab(value as InvitationsTab);
    // keep the address in step with the tab, so it can be shared or reloaded
    window.history.replaceState(
      null,
      '',
      value === 'all' ? window.location.pathname : `?status=${value}`
    );
  }

  return (
    <Tabs items={TABS} value={tab} onValueChange={onTabChange}>
      {TABS.map((item) => (
        <TabPanel key={item.value} value={item.value}>
          <InvitationsList tab={item.value} />
        </TabPanel>
      ))}
    </Tabs>
  );
}
