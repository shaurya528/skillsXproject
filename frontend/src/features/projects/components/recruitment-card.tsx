'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { ApiError } from '@/lib/api/errors';
import { useChangeProjectStatus } from '../hooks';
import { STATUS_INFO, getStatusActions, type StatusAction } from '../status-actions';
import type { Project } from '../types';
import { StatusBadge } from './status-badges';

export function RecruitmentCard({ project }: { project: Project }) {
  const [selected, setSelected] = useState<StatusAction | null>(null);
  const [error, setError] = useState<string | null>(null);
  const change = useChangeProjectStatus(project.id);

  const actions = getStatusActions(project);

  function close() {
    if (change.isPending) return;
    setSelected(null);
    setError(null);
  }

  async function onConfirm() {
    if (!selected) return;
    setError(null);
    try {
      await change.mutateAsync(selected.to);
      toast.success(`Status changed to "${selected.to}"`);
      setSelected(null);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <Card className="sm:p-6">
      <h2 className="text-xl font-semibold">Recruitment</h2>
      <div className="mt-3 flex items-center gap-2">
        <StatusBadge status={project.status} />
      </div>
      <p className="mt-2 text-sm text-ink-muted">{STATUS_INFO[project.status]}</p>

      {actions.length > 0 ? (
        <ul className="mt-5 space-y-3">
          {actions.map((action) => (
            <li
              key={action.to}
              className="flex flex-col gap-3 rounded-xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{action.title}</p>
                <p className="text-sm text-ink-muted">{action.disabledReason ?? action.summary}</p>
              </div>
              <Button
                variant={action.variant}
                disabled={Boolean(action.disabledReason)}
                onClick={() => setSelected(action)}
                className="shrink-0"
              >
                {action.button}
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-sm text-ink-muted">This is the final status. Nothing more to change.</p>
      )}

      <ConfirmDialog
        open={selected !== null}
        onClose={close}
        onConfirm={onConfirm}
        title={selected?.title ?? ''}
        description={selected?.confirm}
        confirmLabel={selected?.button ?? 'Confirm'}
        variant={selected?.variant === 'danger' ? 'danger' : 'primary'}
        loading={change.isPending}
        error={error}
      />
    </Card>
  );
}
