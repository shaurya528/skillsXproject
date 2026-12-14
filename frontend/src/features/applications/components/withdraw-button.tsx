'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button, type ButtonVariant } from '@/components/ui/button';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { ApiError } from '@/lib/api/errors';
import { useWithdrawApplication } from '../hooks';

interface WithdrawButtonProps {
  applicationId: string;
  projectTitle: string;
  variant?: ButtonVariant;
  className?: string;
}

// Used on the "my applications" cards and on the project page
export function WithdrawButton({
  applicationId,
  projectTitle,
  variant = 'secondary',
  className,
}: WithdrawButtonProps) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const withdraw = useWithdrawApplication();

  function close() {
    if (withdraw.isPending) return;
    setOpen(false);
    setError(null);
  }

  async function onConfirm() {
    setError(null);
    try {
      await withdraw.mutateAsync(applicationId);
      toast.success('Application withdrawn');
      setOpen(false);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <>
      <Button
        variant={variant}
        size="sm"
        className={className}
        onClick={() => setOpen(true)}
        aria-label={`Withdraw your application to ${projectTitle}`}
      >
        Withdraw application
      </Button>
      <ConfirmDialog
        open={open}
        onClose={close}
        onConfirm={onConfirm}
        title="Withdraw your application?"
        description={`The lead of "${projectTitle}" is notified. You can apply again later if the project is still open.`}
        confirmLabel="Withdraw"
        variant="danger"
        loading={withdraw.isPending}
        error={error}
      />
    </>
  );
}
