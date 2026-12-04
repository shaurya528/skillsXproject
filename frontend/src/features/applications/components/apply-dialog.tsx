'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { Modal } from '@/components/ui/modal';
import { Textarea } from '@/components/ui/textarea';
import { ApiError } from '@/lib/api/errors';
import { useSubmitApplication } from '../hooks';
import { applySchema, type ApplyValues } from '../schemas';

const MAX_LENGTH = 1000;

// Only exists while the dialog is open, so the message always starts empty
function ApplyForm({ projectId, onClose }: { projectId: string; onClose: () => void }) {
  const [formError, setFormError] = useState<string | null>(null);
  const submit = useSubmitApplication(projectId);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ApplyValues>({
    resolver: zodResolver(applySchema),
    defaultValues: { message: '' },
  });

  const length = watch('message').length;

  async function onSubmit(values: ApplyValues) {
    setFormError(null);
    try {
      await submit.mutateAsync(values.message || undefined);
      toast.success('Application sent. The lead has been notified.');
      onClose();
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FormAlert message={formError} />
      <Textarea
        label="Message (optional)"
        placeholder="For example: I have built REST APIs with Node.js and would like to help with the backend."
        hint={`${length} / ${MAX_LENGTH}`}
        error={errors.message?.message}
        data-autofocus
        {...register('message')}
      />
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" loading={submit.isPending}>
          Send application
        </Button>
      </div>
    </form>
  );
}

interface ApplyDialogProps {
  open: boolean;
  onClose: () => void;
  projectId: string;
  projectTitle: string;
}

export function ApplyDialog({ open, onClose, projectId, projectTitle }: ApplyDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Apply to ${projectTitle}`}
      description="Tell the lead why you would be a good fit. A message is optional."
    >
      <ApplyForm projectId={projectId} onClose={onClose} />
    </Modal>
  );
}
