'use client';

import Link from 'next/link';
import { Bell } from 'lucide-react';
import { useUnreadCount } from '@/features/notifications/hooks';

export function NotificationBell() {
  const { data: count = 0 } = useUnreadCount();
  const label = count > 0 ? `Notifications, ${count} unread` : 'Notifications';

  return (
    <Link
      href="/notifications"
      aria-label={label}
      className="relative flex h-11 w-11 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
    >
      <Bell className="h-5 w-5" aria-hidden />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-semibold text-white"
        >
          {count > 9 ? '9+' : count}
        </span>
      )}
    </Link>
  );
}
