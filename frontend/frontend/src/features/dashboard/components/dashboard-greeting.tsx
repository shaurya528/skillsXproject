'use client';

import { Skeleton } from '@/components/ui/skeleton';
import { useMe } from '@/features/profile/hooks';

export function DashboardGreeting() {
  const { data, isPending, isError } = useMe();

  if (isPending) return <Skeleton className="h-9 w-64" />;
  if (isError || !data) {
    return <p className="text-danger">We could not load your profile. Please refresh the page.</p>;
  }

  const firstName = data.profile.name.split(' ')[0] || 'there';
  return <h1 className="text-3xl font-bold">Hi, {firstName}</h1>;
}
