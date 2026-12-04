import type { Skill } from '@/features/skills/types';

export interface Profile {
  id: string;
  name: string;
  college: string | null;
  major: string | null;
  interestedIn: string[];
  github: string | null;
  linkedin: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  contactEmail: string | null;
  discord: string | null;
  phone: string | null;
}

// The answer of GET /users/me
export interface MeResponse {
  profile: Profile;
  skills: Skill[];
  contact: Contact;
}

// Where a form is shown: in Settings, or in the first-time setup
export type FormVariant = 'settings' | 'onboarding';
