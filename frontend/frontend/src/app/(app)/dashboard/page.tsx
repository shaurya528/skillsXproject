import type { Metadata } from 'next';
import { DashboardGreeting } from '@/features/dashboard/components/dashboard-greeting';

export const metadata: Metadata = { title: 'Dashboard' };

// Placeholder. The real dashboard comes in Step 23b.
export default function DashboardPage() {
  return (
    <div className="space-y-2">
      <DashboardGreeting />
      <p className="text-ink-muted">Your applications, invitations and projects will appear here.</p>
    </div>
  );
}
