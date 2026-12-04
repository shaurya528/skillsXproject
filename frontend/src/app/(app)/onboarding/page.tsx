import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { OnboardingFlow } from '@/features/profile/components/onboarding-flow';

export const metadata: Metadata = { title: 'Welcome' };

type SearchParams = Promise<{ next?: string | string[] }>;

// Reads ?next= inside Suspense, so the rest of the page can load at once
async function OnboardingWithNext({ searchParams }: { searchParams: SearchParams }) {
  const { next } = await searchParams;
  return <OnboardingFlow next={Array.isArray(next) ? next[0] : next} />;
}

export default function OnboardingPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="mx-auto max-w-2xl">
      <Suspense fallback={<Skeleton className="h-[32rem] rounded-xl" />}>
        <OnboardingWithNext searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
