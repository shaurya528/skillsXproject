import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { SettingsTabs, type SettingsTab } from '@/features/profile/components/settings-tabs';

export const metadata: Metadata = { title: 'Settings' };

type SearchParams = Promise<{ tab?: string | string[] }>;

const TABS: SettingsTab[] = ['profile', 'skills', 'contact'];

// Reads ?tab= inside Suspense, so the rest of the page can load at once
async function SettingsWithTab({ searchParams }: { searchParams: SearchParams }) {
  const { tab } = await searchParams;
  const value = Array.isArray(tab) ? tab[0] : tab;
  const initialTab = TABS.find((candidate) => candidate === value) ?? 'profile';
  return <SettingsTabs initialTab={initialTab} />;
}

export default function SettingsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="mt-1 text-ink-muted">Choose how other students see you.</p>
      </header>
      <Suspense fallback={<Skeleton className="h-96 max-w-2xl rounded-xl" />}>
        <SettingsWithTab searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
