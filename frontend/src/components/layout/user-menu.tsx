'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { FileText, LogOut, Mail, Settings } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { signOut } from '@/features/auth/api';
import { useMe } from '@/features/profile/hooks';

const ITEMS = [
  { href: '/applications', label: 'My applications', icon: FileText },
  { href: '/invitations', label: 'My invitations', icon: Mail },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function UserMenu() {
  const { data, isPending } = useMe();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Close on a click outside, and on Escape (focus goes back to the button)
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  async function onLogout() {
    setLeaving(true);
    await signOut().catch(() => undefined);
    window.location.assign('/login');
  }

  if (isPending) return <Skeleton className="h-10 w-10 rounded-full" />;

  const name = data?.profile.name || 'Account';

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Account menu for ${name}`}
        className="flex h-11 w-11 items-center justify-center rounded-full"
      >
        <Avatar name={name} />
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute right-0 z-40 mt-2 w-64 rounded-xl border border-border bg-surface p-2 shadow-lg"
        >
          <p className="truncate px-3 py-2 text-sm font-semibold">{name}</p>
          <ul className="border-t border-border pt-1">
            {ITEMS.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center gap-3 rounded-lg px-3 text-sm hover:bg-surface-muted"
                >
                  <Icon className="h-4 w-4 text-ink-muted" aria-hidden />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-1 border-t border-border pt-1">
            <button
              type="button"
              onClick={onLogout}
              disabled={leaving}
              className="flex h-11 w-full items-center gap-3 rounded-lg px-3 text-sm hover:bg-surface-muted disabled:opacity-60"
            >
              <LogOut className="h-4 w-4 text-ink-muted" aria-hidden />
              {leaving ? 'Logging out...' : 'Log out'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
