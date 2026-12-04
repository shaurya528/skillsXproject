import { z } from 'zod';
import { optionalWebLink } from '@/lib/validation';
import { STAGES } from './types';

export const MAX_TEAM_SIZE = 20; // the backend accepts 2 to 20
export const MAX_REQUIRED_SKILLS = 15;

export const projectSchema = z.object({
  title: z.string().trim().min(1, 'Give your project a title').max(150, 'Use at most 150 characters'),
  description: z.string().trim().max(2000, 'Use at most 2000 characters'),
  domain: z.string().trim().max(100, 'Use at most 100 characters'),
  stage: z.enum(STAGES),
  // a Select gives text, so the number is checked as text and converted when sending
  maxTeamSize: z
    .string()
    .regex(/^\d+$/, 'Choose a team size')
    .refine((value) => Number(value) >= 2 && Number(value) <= MAX_TEAM_SIZE, 'Choose between 2 and 20'),
  githubUrl: optionalWebLink(300),
  requiredSkillIds: z.array(z.string()).max(MAX_REQUIRED_SKILLS, 'Choose up to 15 skills'),
});
export type ProjectFormValues = z.infer<typeof projectSchema>;

// The create endpoint does not accept empty texts, so empty fields are left out
export const toCreateProjectPayload = (values: ProjectFormValues) => ({
  title: values.title,
  ...(values.description ? { description: values.description } : {}),
  ...(values.domain ? { domain: values.domain } : {}),
  stage: values.stage,
  maxTeamSize: Number(values.maxTeamSize),
  ...(values.githubUrl ? { githubUrl: values.githubUrl } : {}),
  ...(values.requiredSkillIds.length > 0 ? { requiredSkillIds: values.requiredSkillIds } : {}),
});
export type CreateProjectPayload = ReturnType<typeof toCreateProjectPayload>;

const emptyToNull = (value: string) => (value === '' ? null : value);

// The edit endpoint accepts null, so a field you empty is really cleared
export const toUpdateProjectPayload = (values: ProjectFormValues) => ({
  title: values.title,
  description: emptyToNull(values.description),
  domain: emptyToNull(values.domain),
  stage: values.stage,
  maxTeamSize: Number(values.maxTeamSize),
  githubUrl: emptyToNull(values.githubUrl),
});
export type UpdateProjectPayload = ReturnType<typeof toUpdateProjectPayload>;
