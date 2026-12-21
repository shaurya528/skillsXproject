'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { cn, timeAgo } from '@/lib/utils';
import { getNotificationMeta, toneClasses } from '../notification-meta';
import type { AppNotification } from '../types';

interface NotificationItemProps {
  notification: AppNotification;
  onMarkRead: (id: string) => void;
}

export function NotificationItem({ notification, onMarkRead }: NotificationItemProps) {
  const meta = getNotificationMeta(notification.type);
  const href = meta.href(notification.relatedProjectId);
  const Icon = meta.icon;
  const unread = !notification.isRead;

  const content = (
    <>
      <span
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
          toneClasses[meta.tone]
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        {unread && <span className="sr-only">Unread. </span>}
        <span className={cn('block text-sm', unread && 'font-semibold')}>
          {notification.message ?? 'Something happened'}
        </span>
        <time
          dateTime={notification.createdAt}
          title={new Date(notification.createdAt).toLocaleString()}
          className="mt-0.5 block text-xs text-ink-muted"
        >
          {timeAgo(notification.createdAt)}
        </time>
      </span>
      {unread && <span aria-hidden className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />}
    </>
  );

  return (
    <li
      className={cn(
        'flex items-center gap-2 rounded-xl border p-2',
        unread ? 'border-primary/30 bg-primary-soft/50' : 'border-border bg-surface'
      )}
    >
      {href ? (
        <Link
          href={href}
          onClick={() => {
            // opening it counts as reading it
            if (unread) onMarkRead(notification.id);
          }}
          className="flex min-w-0 flex-1 items-start gap-3 rounded-lg p-2 hover:bg-surface-muted"
        >
          {content}
        </Link>
      ) : (
        <div className="flex min-w-0 flex-1 items-start gap-3 p-2">{content}</div>
      )}

      {unread && (
        <Button
          variant="ghost"
          size="sm"
          className="shrink-0"
          onClick={() => onMarkRead(notification.id)}
        >
          Mark as read
        </Button>
      )}
    </li>
  );
}
