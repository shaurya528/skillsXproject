import type { ProjectStatus, Stage } from '@/features/projects/types';

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';

// One of my own applications, as GET /users/me/applications returns it
export interface MyApplication {
  id: string;
  projectId: string;
  message: string | null;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
  project: {
    id: string;
    title: string;
    domain: string | null;
    stage: Stage;
    status: ProjectStatus;
    owner: { id: string; name: string };
  } | null;
}

// The answer to "I apply" (the fields we need)
export interface SubmittedApplication {
  id: string;
  projectId: string;
  status: ApplicationStatus;
}
