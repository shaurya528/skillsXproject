import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  href: string;
  // true for things the person must act on: they light up when above zero
  needsAction?: boolean;
}

export function StatCard({ icon: Icon, label, value, href, needsAction = false }: StatCardProps) {
  const highlighted = needsAction && value > 0;

  return (
    <Link
      href={href}
      className={cn(
        'flex items-center gap-4 rounded-xl border p-4 transition-shadow hover:shadow-md',
        highlighted ? 'border-primary/40 bg-primary-soft' : 'border-border bg-surface'
      )}
    >
      <span
        className={cn(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-full',
          highlighted ? 'bg-primary text-white' : 'bg-surface-muted text-ink-muted'
        )}
      >
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <span>
        <span className="block text-2xl font-bold leading-none">{value}</span>
        <span className="mt-1 block text-sm text-ink-muted">{label}</span>
      </span>
    </Link>
  );
}
