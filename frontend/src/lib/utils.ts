import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Combine class names, letting later ones win over conflicting earlier ones
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

// "Shaurya Raj" -> "SR", "Priya" -> "P"
export const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
};

// A link typed by a user may only be shown if it is a normal web address.
// Without this check, an address like "javascript:..." would run code when clicked.
export function safeHttpUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

// "2026-12-03T10:00:00Z" -> "3 Dec 2026"
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
