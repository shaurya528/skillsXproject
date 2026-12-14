export interface Skill {
  id: string;
  name: string;
  category: string | null;
}

// "projects (or students) that have ANY of these skills" or "ALL of these skills"
export type SkillMatch = 'any' | 'all';
