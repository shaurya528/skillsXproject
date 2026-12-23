'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Button, buttonStyles } from '@/components/ui/button';

interface ErrorViewProps {
  error: Error & { digest?: string };
  reset: () => void;
  homeHref?: string;
  homeLabel?: string;
}

export function ErrorView({
  error,
  reset,
  homeHref = '/',
  homeLabel = 'Go to the home page',
}: ErrorViewProps) {
  // leave a trace in the browser console, so the problem can be found
  useEffect(() => {
    console.error(error);
  }, [error]);

  const isProduction = process.env.NODE_ENV === 'production';

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-danger-soft text-danger">
        <TriangleAlert className="h-10 w-10" aria-hidden />
      </span>
      <h1 className="mt-6 text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-ink-muted">
        We hit an unexpected problem. Try again, and if it keeps happening, come back in a few
        minutes.
      </p>
      {isProduction
        ? error.digest && (
            <p className="mt-3 text-xs text-ink-muted">Reference: {error.digest}</p>
          )
        : <p className="mt-3 max-w-full break-words rounded-lg bg-surface-muted px-3 py-2 font-mono text-xs text-ink-muted">
            {error.message}
          </p>}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={reset}>
          Try again
        </Button>
        <Link href={homeHref} className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
          {homeLabel}
        </Link>
      </div>
    </div>
  );
}
