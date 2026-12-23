'use client';

import { ErrorView } from '@/components/layout/error-view';

// A crash inside the app keeps the navigation visible, and offers to try again
export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorView error={error} reset={reset} homeHref="/dashboard" homeLabel="Go to my dashboard" />
  );
}
