'use client';

import { ErrorView } from '@/components/layout/error-view';

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center">
      <ErrorView error={error} reset={reset} />
    </main>
  );
}
