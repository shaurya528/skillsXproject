'use client';

import Link from 'next/link';
import { useState } from 'react';
import { TriangleAlert, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import { Button, buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FormAlert } from '@/components/ui/form-alert';
import { Modal } from '@/components/ui/modal';
import { Select } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useMyProjects } from '@/features/projects/hooks';
import { ApiError } from '@/lib/api/errors';
import { useSendInvitation } from '../hooks';

const MAX_MESSAGE = 1000;

// The projects that can take one more person right now
const ELIGIBLE_QUERY = { role: 'lead', status: 'Looking for Members', limit: 50 };

// Only exists while the dialog is open, so it always starts empty
function InviteForm({
  person,
  onClose,
}: {
  person: { id: string; name: string };
  onClose: () => void;
}) {
  const projects = useMyProjects(ELIGIBLE_QUERY);
  const send = useSendInvitation();
  const [chosen, setChosen] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  if (projects.isPending) {
    return (
      <div className="space-y-3" aria-hidden>
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-28 w-full" />
      </div>
    );
  }

  if (projects.isError) {
    return (
      <div className="space-y-3">
        <p className="flex items-center gap-2 text-sm text-ink-muted">
          <TriangleAlert className="h-4 w-4" aria-hidden />
          We could not load your projects.
        </p>
        <Button variant="secondary" onClick={() => projects.refetch()} loading={projects.isRefetching}>
          Try again
        </Button>
      </div>
    );
  }

  // a project that is recruiting but already full cannot take anyone
  const eligible = projects.data.data.filter((project) => project.openSlots > 0);

  if (eligible.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-ink-muted">
          You have no project that can take someone right now. A project needs to be recruiting
          and to have a free spot.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/projects/new" className={buttonStyles()}>
            Start a project
          </Link>
          <Link href="/dashboard" className={buttonStyles({ variant: 'secondary' })}>
            Go to my projects
          </Link>
        </div>
      </div>
    );
  }

  // with only one project to choose from, it is already chosen
  const projectId = chosen || (eligible.length === 1 ? eligible[0].id : '');
  const tooLong = message.length > MAX_MESSAGE;

  async function onSubmit() {
    if (!projectId || tooLong) return;
    setFormError(null);
    try {
      await send.mutateAsync({
        projectId,
        inviteeId: person.id,
        message: message.trim() || undefined,
      });
      toast.success(`Invitation sent to ${person.name}`);
      onClose();
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <div className="space-y-4">
      <FormAlert message={formError} />
      <Select
        label="Project"
        placeholder="Choose a project"
        value={projectId}
        onChange={(event) => setChosen(event.target.value)}
      >
        {eligible.map((project) => (
          <option key={project.id} value={project.id}>
            {project.title} ({project.openSlots} {project.openSlots === 1 ? 'spot' : 'spots'} open)
          </option>
        ))}
      </Select>
      <Textarea
        label="Message (optional)"
        placeholder="Tell them why you think they would be a good fit."
        hint={`${message.length} / ${MAX_MESSAGE}`}
        error={tooLong ? 'Use at most 1000 characters' : undefined}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        data-autofocus
      />
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={onSubmit} loading={send.isPending} disabled={!projectId || tooLong}>
          Send invitation
        </Button>
      </div>
    </div>
  );
}

// The card on someone's profile
export function InvitePanel({ person }: { person: { id: string; name: string } }) {
  const [open, setOpen] = useState(false);
  const firstName = person.name.split(' ')[0] || person.name;

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <UserPlus className="h-5 w-5 text-primary" aria-hidden />
        Invite to a project
      </h2>
      <p className="mt-2 text-sm text-ink-muted">
        Ask {firstName} to join one of your projects. They will get a notification.
      </p>
      <Button size="lg" className="mt-4 w-full" onClick={() => setOpen(true)}>
        Invite {firstName}
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={`Invite ${person.name}`}
        description="Choose one of your projects that is recruiting."
      >
        <InviteForm person={person} onClose={() => setOpen(false)} />
      </Modal>
    </Card>
  );
}
