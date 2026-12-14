'use client';

import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { ApiError } from '@/lib/api/errors';
import { useProjectMembers, useRemoveMember } from '../hooks';
import type { Member, Project } from '../types';

// The team as the lead sees it: with a Remove button for everyone except the lead
export function TeamCard({ project }: { project: Project }) {
  const { data, isPending, isError, refetch, isRefetching } = useProjectMembers(project.id);
  const [target, setTarget] = useState<Member | null>(null);
  const [error, setError] = useState<string | null>(null);
  const remove = useRemoveMember(project.id);

  function close() {
    if (remove.isPending) return;
    setTarget(null);
    setError(null);
  }

  async function onConfirm() {
    if (!target) return;
    setError(null);
    try {
      await remove.mutateAsync(target.userId);
      toast.success(`${target.name} was removed from the team`);
      setTarget(null);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <Card className="sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">Team</h2>
        <Badge>
          {project.memberCount} of {project.maxTeamSize}
        </Badge>
      </div>

      {isPending ? (
        <div className="space-y-3" aria-hidden>
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
      ) : isError ? (
        <div className="space-y-3">
          <p className="text-sm text-ink-muted">We could not load the team.</p>
          <Button variant="secondary" onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {data.data.map((member) => (
              <li key={member.userId} className="flex items-center gap-3">
                <Avatar name={member.name} />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/users/${member.userId}`}
                    className="block truncate font-medium hover:text-primary hover:underline"
                  >
                    {member.name}
                  </Link>
                  {member.major && <p className="truncate text-sm text-ink-muted">{member.major}</p>}
                </div>
                {member.role === 'lead' ? (
                  <Badge tone="primary">Lead</Badge>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setTarget(member)}
                    aria-label={`Remove ${member.name} from the team`}
                  >
                    Remove
                  </Button>
                )}
              </li>
            ))}
          </ul>
          {data.data.length <= 1 && (
            <p className="mt-4 text-sm text-ink-muted">
              You are the only one on the team so far. People join when you accept their
              application, or when they accept your invitation.
            </p>
          )}
        </>
      )}

      <p className="mt-4 border-t border-border pt-3 text-sm text-ink-muted">
        {project.openSlots === 0
          ? 'The team is full.'
          : `${project.openSlots} ${project.openSlots === 1 ? 'spot' : 'spots'} open`}
      </p>

      <ConfirmDialog
        open={target !== null}
        onClose={close}
        onConfirm={onConfirm}
        title={`Remove ${target?.name ?? 'this person'}?`}
        description="They will be notified. You will no longer see each other's contact details, and the spot becomes free. They can apply again later."
        confirmLabel="Remove from team"
        variant="danger"
        loading={remove.isPending}
        error={error}
      />
    </Card>
  );
}
