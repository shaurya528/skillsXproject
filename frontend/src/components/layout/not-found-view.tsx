import Link from 'next/link';
import { Compass } from 'lucide-react';
import { buttonStyles } from '@/components/ui/button';

interface NotFoundViewProps {
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}

export function NotFoundView({ primary, secondary }: NotFoundViewProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center">
      <span className="flex h-20 w-20 animate-float items-center justify-center rounded-full bg-primary-soft text-primary">
        <Compass className="h-10 w-10" aria-hidden />
      </span>
      <p className="mt-6 font-display text-6xl font-bold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-bold">We could not find that page</h1>
      <p className="mt-2 text-ink-muted">
        The link may be old, or the page may have moved. Let&rsquo;s get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href={primary.href} className={buttonStyles({ size: 'lg' })}>
          {primary.label}
        </Link>
        {secondary && (
          <Link href={secondary.href} className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
            {secondary.label}
          </Link>
        )}
      </div>
    </div>
  );
}
