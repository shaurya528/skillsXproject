import type { Metadata } from 'next';
import { DashboardGreeting } from '@/features/dashboard/components/dashboard-greeting';
import { DashboardView } from '@/features/dashboard/components/dashboard-view';

export const metadata: Metadata = { title: 'Dashboard' };

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardGreeting />
      <DashboardView />
    </div>
  );
}
