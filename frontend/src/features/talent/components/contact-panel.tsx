'use client';

import Link from 'next/link';
import { Copy, Lock, MessageCircle, Phone, Mail, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ApiError } from '@/lib/api/errors';
import { useUserContact } from '../hooks';

interface ContactRowProps {
  icon: LucideIcon;
  label: string;
  value: string | null;
  href?: string;
}

function ContactRow({ icon: Icon, label, value, href }: ContactRowProps) {
  async function copy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} copied`);
    } catch {
      toast.error('Could not copy. Select the text and copy it by hand.');
    }
  }

  return (
    <li className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">{label}</p>
        {value ? (
          href ? (
            <a href={href} className="block break-words font-medium text-primary hover:underline">
              {value}
            </a>
          ) : (
            <p className="break-words font-medium">{value}</p>
          )
        ) : (
          <p className="text-sm text-ink-muted">Not shared</p>
        )}
      </div>
      {value && (
        <Button variant="ghost" size="sm" onClick={copy} aria-label={`Copy ${label.toLowerCase()}`}>
          <Copy className="h-4 w-4" aria-hidden />
        </Button>
      )}
    </li>
  );
}

interface ContactPanelProps {
  userId: string;
  name: string;
  isMe: boolean;
}

export function ContactPanel({ userId, name, isMe }: ContactPanelProps) {
  const firstName = name.split(' ')[0] || name;
  // On your own profile there is nothing to ask for
  const query = useUserContact(userId, !isMe);

  if (isMe) {
    return (
      <Card>
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Lock className="h-5 w-5 text-ink-muted" aria-hidden />
          Contact details
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Only people you are on a team with can see your contact details.
        </p>
        <Link
          href="/settings?tab=contact"
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
        >
          Change your contact details
        </Link>
      </Card>
    );
  }

  if (query.isPending) {
    return (
      <Card aria-hidden className="space-y-3">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </Card>
    );
  }

  if (query.isError) {
    // 403 is the normal answer for somebody you are not on a team with
    if (query.error instanceof ApiError && query.error.status === 403) {
      return (
        <Card>
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Lock className="h-5 w-5 text-ink-muted" aria-hidden />
            Contact details
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Contact details are private. You will see {firstName}&rsquo;s when you are on the same
            team: when you lead a project they joined, or they lead a project you joined.
          </p>
        </Card>
      );
    }

    return (
      <Card>
        <p className="text-sm text-ink-muted">We could not check the contact details.</p>
        <Button
          variant="secondary"
          className="mt-3"
          onClick={() => query.refetch()}
          loading={query.isRefetching}
        >
          Try again
        </Button>
      </Card>
    );
  }

  const contact = query.data;
  const hasAny = Boolean(contact.contactEmail || contact.discord || contact.phone);

  return (
    <Card>
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Users className="h-5 w-5 text-primary" aria-hidden />
        Contact details
      </h2>
      <p className="mt-1 text-sm text-ink-muted">
        Shared with you because you are on the same team.
      </p>

      {hasAny ? (
        <ul className="mt-4 space-y-4">
          <ContactRow
            icon={Mail}
            label="Email"
            value={contact.contactEmail}
            href={contact.contactEmail ? `mailto:${contact.contactEmail}` : undefined}
          />
          <ContactRow icon={MessageCircle} label="Discord" value={contact.discord} />
          <ContactRow
            icon={Phone}
            label="Phone"
            value={contact.phone}
            href={contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, '')}` : undefined}
          />
        </ul>
      ) : (
        <p className="mt-4 text-sm text-ink-muted">
          {firstName} has not added contact details yet.
        </p>
      )}

      <p className="mt-4 border-t border-border pt-3 text-xs text-ink-muted">
        Please use these details only to work together on the project.
      </p>
    </Card>
  );
}
