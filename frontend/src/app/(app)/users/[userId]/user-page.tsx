'use client';

import Link from 'next/link';
import { SearchX, TriangleAlert } from 'lucide-react';
import { Button, buttonStyles } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { InvitePanel } from '@/features/invitations/components/invite-panel';
import { useMe } from '@/features/profile/hooks';
import {
  PublicProfile,
  PublicProfileSkeleton,
} from '@/features/talent/components/public-profile';
import { useUser } from '@/features/talent/hooks';
import { ApiError } from '@/lib/api/errors';

// This file brings the features together (the invite button and the contact
// reveal will be added here in the next steps)
export function UserPage({ userId }: { userId: string }) {
  const me = useMe();
  const user = useUser(userId);

  if (user.isPending || me.isPending) return <PublicProfileSkeleton />;

  if (user.isError) {
    if (user.error instanceof ApiError && user.error.status === 404) {
      return (
        <EmptyState
          icon={SearchX}
          title="We could not find this person"
          description="The profile may have been removed."
          action={
            <Link href="/talent" className={buttonStyles()}>
              Browse talent
            </Link>
          }
        />
      );
    }
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load this profile"
        description="Check your connection and try again."
        action={
          <Button onClick={() => user.refetch()} loading={user.isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  const isMe = me.data?.profile.id === user.data.id;

  return (
    <PublicProfile person={user.data} isMe={isMe}>
      {!isMe && <InvitePanel person={{ id: user.data.id, name: user.data.name }} />}
    </PublicProfile>
  );
}
