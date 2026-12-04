import type { Metadata } from 'next';
import { DashboardGreeting } from '@/features/dashboard/components/dashboard-greeting';
import { DashboardView } from '@/features/dashboard/components/dashboard-view';
import { ProfileCompletionCard } from '@/features/dashboard/components/profile-completion-card';

export const metadata: Metadata = { title: 'Dashboard' };

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardGreeting />
      <ProfileCompletionCard />
      <DashboardView />
    </div>
  );
}
