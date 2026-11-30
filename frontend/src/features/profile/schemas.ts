import { z } from 'zod';

const emptyToNull = (value: string) => (value === '' ? null : value);

// A link is optional, but when it is filled in it must be a web address
const webLink = z
  .string()
  .trim()
  .max(200, 'Use at most 200 characters')
  .refine((value) => value === '' || /^https?:\/\/\S+$/i.test(value), 'Start with https://');

export const profileSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(100, 'Use at most 100 characters'),
  college: z.string().trim().max(150, 'Use at most 150 characters'),
  major: z.string().trim().max(100, 'Use at most 100 characters'),
  interestedIn: z
    .array(z.string().trim().min(1).max(50))
    .max(20, 'Choose up to 20 interests'),
  github: webLink,
  linkedin: webLink,
});
export type ProfileValues = z.infer<typeof profileSchema>;

// The backend wants null for "empty", not an empty text
export const toProfilePayload = (values: ProfileValues) => ({
  name: values.name,
  college: emptyToNull(values.college),
  major: emptyToNull(values.major),
  interestedIn: values.interestedIn,
  github: emptyToNull(values.github),
  linkedin: emptyToNull(values.linkedin),
});
export type ProfilePayload = ReturnType<typeof toProfilePayload>;

export const contactSchema = z.object({
  contactEmail: z
    .string()
    .trim()
    .max(254, 'Use at most 254 characters')
    .refine(
      (value) => value === '' || z.string().email().safeParse(value).success,
      'Enter a valid email address'
    ),
  discord: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || (value.length >= 2 && value.length <= 100),
      'Use between 2 and 100 characters'
    ),
  phone: z
    .string()
    .trim()
    .refine(
      (value) => value === '' || /^[+0-9\s\-()]{7,20}$/.test(value),
      'Use 7 to 20 characters: digits, +, -, spaces and brackets'
    ),
});
export type ContactValues = z.infer<typeof contactSchema>;

export const toContactPayload = (values: ContactValues) => ({
  contactEmail: emptyToNull(values.contactEmail),
  discord: emptyToNull(values.discord),
  phone: emptyToNull(values.phone),
});
export type ContactPayload = ReturnType<typeof toContactPayload>;
