import { api } from '@/lib/api/client';
import type { Skill } from '@/features/skills/types';
import type { ContactPayload, ProfilePayload } from './schemas';
import type { Contact, MeResponse, Profile } from './types';

export const getMe = () => api.get<MeResponse>('/users/me');

export const updateProfile = (payload: ProfilePayload) =>
  api.patch<Profile>('/users/me', payload);

export const updateContact = (payload: ContactPayload) =>
  api.patch<Contact>('/users/me/contact', payload);

// Replaces ALL of my skills with exactly this list
export const replaceMySkills = (skillIds: string[]) =>
  api.put<{ skills: Skill[] }>('/users/me/skills', { skillIds });
