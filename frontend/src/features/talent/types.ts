import type { Skill } from '@/features/skills/types';

// A student as other students see them: no contact details, ever
export interface Talent {
  id: string;
  name: string;
  college: string | null;
  major: string | null;
  skills: Skill[];
  interestedIn: string[];
  github: string | null;
  linkedin: string | null;
}
