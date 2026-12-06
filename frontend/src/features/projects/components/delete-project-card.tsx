'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { controlClasses } from '@/components/ui/form-field';
import { ApiError } from '@/lib/api/errors';
import { cn } from '@/lib/utils';
import { useDeleteProject } from '../hooks';
import type { Project } from '../types';

export function DeleteProjectCard({ project }: { project: Project }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const remove = useDeleteProject(project.id);

  const teammates = project.memberCount - 1; // everyone except the lead

  function close() {
    if (remove.isPending) return;
    setOpen(false);
    setTyped('');
    setError(null);
  }

  async function onConfirm() {
    setError(null);
    try {
      await remove.mutateAsync();
      setLeaving(true); // keeps the button busy until the dashboard opens
      toast.success('Project deleted');
      router.replace('/dashboard');
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <Card className="border-danger/40 sm:p-6">
      <h2 className="text-xl font-semibold">Delete project</h2>
      <p className="mt-1 text-sm text-ink-muted">
        This removes the project for everyone: its team list, its applications and its invitations
        are deleted too. It cannot be undone.
      </p>
      <Button variant="danger" className="mt-5" onClick={() => setOpen(true)}>
        Delete this project
      </Button>

      <ConfirmDialog
        open={open}
        onClose={close}
        onConfirm={onConfirm}
        title="Delete this project?"
        description={`"${project.title}" will be gone for good.`}
        confirmLabel="Delete project"
        variant="danger"
        loading={remove.isPending || leaving}
        confirmDisabled={typed.trim().toLowerCase() !== 'delete'}
        error={error}
      >
        <div className="space-y-3 text-sm">
          {teammates > 0 && (
            <p className="rounded-lg border border-warning/40 bg-warning-soft px-3 py-2 text-warning">
              {teammates} {teammates === 1 ? 'person is' : 'people are'} on your team. They are{' '}
              <strong>not notified</strong>, so tell them before you delete.
            </p>
          )}
          <div className="space-y-1.5">
            <label htmlFor="confirm-delete" className="block font-medium">
              Type <span className="font-mono">delete</span> to confirm
            </label>
            <input
              id="confirm-delete"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              data-autofocus
              className={cn(controlClasses(false), 'h-11')}
            />
          </div>
        </div>
      </ConfirmDialog>
    </Card>
  );
}
