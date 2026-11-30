'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { MOBILE_TABS, getActiveHref } from './nav-config';

export function MobileTabBar() {
  const pathname = usePathname();
  const active = getActiveHref(MOBILE_TABS, pathname);

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around">
        {MOBILE_TABS.map(({ href, label, icon: Icon }) => {
          const isActive = active === href;
          const isNew = href === '/projects/new';

          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium',
                  isActive ? 'text-primary' : 'text-ink-muted'
                )}
              >
                {isNew ? (
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                ) : (
                  <Icon className="h-5 w-5" aria-hidden />
                )}
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
