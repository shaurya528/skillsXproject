import type { Skill } from '@/features/skills/types';

export const STAGES = ['Idea', 'Ongoing', 'Final Phase'] as const;
export type Stage = (typeof STAGES)[number];

export const PROJECT_STATUSES = [
  'Looking for Members',
  'Closed',
  'Team Formed',
  'In Progress',
  'Completed',
  'Archived',
] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export interface ProjectOwner {
  id: string;
  name: string;
  major: string | null;
  college: string | null;
}

// One project, as every project list and detail endpoint returns it
export interface Project {
  id: string;
  ownerId: string;
  owner: ProjectOwner;
  title: string;
  description: string | null;
  domain: string | null;
  stage: Stage;
  status: ProjectStatus;
  maxTeamSize: number;
  githubUrl: string | null;
  requiredSkills: Skill[];
  memberCount: number;
  openSlots: number;
  createdAt: string;
  updatedAt: string;
}

// A project from "my projects", with my role in it
export interface MyProject extends Project {
  myRole: 'lead' | 'member';
}

// One person on a team, as GET /projects/:id/members returns it
export interface Member {
  userId: string;
  name: string;
  major: string | null;
  role: string; // 'lead' or 'member'
  joinedAt: string;
}
