'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Plus } from 'lucide-react';
import { buttonStyles } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { DESKTOP_NAV, getActiveHref } from './nav-config';
import { NotificationBell } from './notification-bell';
import { UserMenu } from './user-menu';

export function Navbar() {
  const pathname = usePathname();
  const active = getActiveHref(DESKTOP_NAV, pathname);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link href="/dashboard" className="font-display text-2xl font-bold text-primary">
          {APP_NAME}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {DESKTOP_NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={active === href ? 'page' : undefined}
              className={cn(
                'flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors',
                active === href
                  ? 'bg-primary-soft text-primary'
                  : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <Link href="/projects/new" className={cn(buttonStyles({ size: 'sm' }), 'mr-2 hidden md:inline-flex')}>
            <Plus className="h-4 w-4" aria-hidden />
            New project
          </Link>
          <NotificationBell />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
