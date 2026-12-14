import type { ProjectStatus, Stage } from '@/features/projects/types';
import type { Skill } from '@/features/skills/types';

export type InvitationStatus = 'pending' | 'accepted' | 'declined' | 'cancelled';

// An invitation I received, as GET /users/me/invitations returns it
export interface MyInvitation {
  id: string;
  projectId: string;
  message: string | null;
  status: InvitationStatus;
  inviter: { id: string; name: string } | null;
  project: {
    id: string;
    title: string;
    domain: string | null;
    stage: Stage;
    status: ProjectStatus;
  } | null;
  createdAt: string;
  updatedAt: string;
}

// An invitation as the project lead sees it, with the invited person's public summary
export interface ProjectInvitation {
  id: string;
  projectId: string;
  inviterId: string;
  inviteeId: string;
  message: string | null;
  status: InvitationStatus;
  invitee: {
    id: string;
    name: string;
    college: string | null;
    major: string | null;
    skills: Skill[];
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface InvitationAnswer {
  id: string;
  status: InvitationStatus;
}
