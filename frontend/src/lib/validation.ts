import { z } from 'zod';

// An optional link: empty is fine, but anything typed must be a web address
export const optionalWebLink = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use at most ${max} characters`)
    .refine((value) => value === '' || /^https?:\/\/\S+$/i.test(value), 'Start with https://');
