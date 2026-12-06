'use client';

import type { ReactNode } from 'react';
import { Button, type ButtonVariant } from './button';
import { FormAlert } from './form-alert';
import { Modal } from './modal';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel: string;
  variant?: ButtonVariant;
  loading?: boolean;
  confirmDisabled?: boolean;
  error?: string | null;
  children?: ReactNode; // extra content, for example a field to type in
}

// "Are you sure?" for actions that matter. Focus starts on Cancel, the safe choice.
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel,
  variant = 'primary',
  loading = false,
  confirmDisabled = false,
  error,
  children,
}: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} description={description}>
      <div className="space-y-4">
        {children}
        <FormAlert message={error ?? null} />
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose} disabled={loading} data-autofocus>
            Cancel
          </Button>
          <Button
            variant={variant}
            onClick={onConfirm}
            loading={loading}
            disabled={confirmDisabled}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
