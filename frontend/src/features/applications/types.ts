import type { ProjectStatus, Stage } from '@/features/projects/types';
import type { Skill } from '@/features/skills/types';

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

// An application as the project lead sees it, with the applicant's public summary
export interface ProjectApplication {
  id: string;
  projectId: string;
  applicantId: string;
  message: string | null;
  status: ApplicationStatus;
  applicant: {
    id: string;
    name: string;
    college: string | null;
    major: string | null;
    skills: Skill[];
  } | null;
  createdAt: string;
  updatedAt: string;
}

// The answer to "I apply" (the fields we need)
export interface SubmittedApplication {
  id: string;
  projectId: string;
  status: ApplicationStatus;
}
