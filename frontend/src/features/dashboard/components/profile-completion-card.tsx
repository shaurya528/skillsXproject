'use client';

import Link from 'next/link';
import { Check } from 'lucide-react';
import { buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useMe } from '@/features/profile/hooks';
import { cn } from '@/lib/utils';

export function ProfileCompletionCard() {
  const { data } = useMe();
  if (!data) return null;

  const items = [
    {
      label: 'Add your college and major',
      done: Boolean(data.profile.college && data.profile.major),
      href: '/settings?tab=profile',
      action: 'Add details',
    },
    {
      label: 'Choose your skills',
      done: data.skills.length > 0,
      href: '/settings?tab=skills',
      action: 'Pick skills',
    },
  ];

  const doneCount = items.filter((item) => item.done).length;
  if (doneCount === items.length) return null; // all done: the card disappears

  return (
    <Card className="border-primary/30 bg-primary-soft">
      <h2 className="text-lg font-semibold">Finish your profile</h2>
      <p className="mt-1 text-sm text-ink-muted">
        People find you by your skills and major. {doneCount} of {items.length} done.
      </p>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.label} className="flex items-center justify-between gap-3">
            <span className="flex items-center gap-3 text-sm">
              <span
                className={cn(
                  'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border',
                  item.done ? 'border-transparent bg-primary text-white' : 'border-ink-muted/40 bg-surface'
                )}
              >
                {item.done && <Check className="h-4 w-4" aria-hidden />}
              </span>
              <span className={item.done ? 'text-ink-muted line-through' : undefined}>
                {item.label}
              </span>
            </span>
            {!item.done && (
              <Link href={item.href} className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
                {item.action}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
