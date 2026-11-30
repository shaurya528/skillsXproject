import type { MyProject } from '@/features/projects/types';

// The answer of GET /users/me/dashboard
export interface DashboardResponse {
  applications: { sentPending: number; receivedPending: number };
  invitations: { receivedPending: number; sentPending: number };
  unreadNotifications: number;
  ownedProjects: { total: number; items: MyProject[] };
  joinedProjects: { total: number; items: MyProject[] };
}
