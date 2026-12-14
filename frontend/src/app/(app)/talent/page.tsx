import type { Metadata } from 'next';
import { Suspense } from 'react';
import { TalentFeedSkeleton } from '@/features/talent/components/talent-card';
import { TalentFeed } from '@/features/talent/components/talent-feed';

export const metadata: Metadata = { title: 'Talent' };

export default function TalentPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Talent</h1>
        <p className="mt-1 text-ink-muted">Find students with the skills your project needs.</p>
      </header>
      {/* the feed reads the web address, so it must sit inside Suspense */}
      <Suspense fallback={<TalentFeedSkeleton />}>
        <TalentFeed />
      </Suspense>
    </div>
  );
}
