'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { ApiError } from '@/lib/api/errors';
import { useRemoveMember } from '../hooks';
import type { Project } from '../types';

// For a member (not the lead) who wants to leave the team
export function LeaveTeamButton({ project, userId }: { project: Project; userId: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const remove = useRemoveMember(project.id);

  function close() {
    if (remove.isPending || leaving) return;
    setOpen(false);
    setError(null);
  }

  async function onConfirm() {
    setError(null);
    try {
      await remove.mutateAsync(userId);
      setLeaving(true); // keeps the button busy until the dashboard opens
      toast.success(`You left ${project.title}`);
      // a closed project is no longer visible to you, so the dashboard is the safe place to go
      router.push('/dashboard');
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <>
      <Button variant="secondary" className="mt-4 w-full" onClick={() => setOpen(true)}>
        Leave this team
      </Button>
      <ConfirmDialog
        open={open}
        onClose={close}
        onConfirm={onConfirm}
        title="Leave this team?"
        description="The lead is notified. You will no longer see each other's contact details, and you can apply again later."
        confirmLabel="Leave team"
        variant="danger"
        loading={remove.isPending || leaving}
        error={error}
      />
    </>
  );
}
