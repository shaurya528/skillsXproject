import Link from 'next/link';
import type { ReactNode } from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { SkillChip } from '@/features/skills/components/skill-chip';
import { safeHttpUrl } from '@/lib/utils';
import type { Talent } from '../types';

interface PublicProfileProps {
  person: Talent;
  isMe: boolean;
  children?: ReactNode; // actions shown next to the profile (inviting, contact details)
}

function ProfileLink({ label, url }: { label: string; url: string | null }) {
  // a link typed by the student is only shown if it is a normal web address
  const safe = safeHttpUrl(url);
  if (!safe) return null;

  return (
    <a
      href={safe}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
    >
      {label}
      <ExternalLink className="h-4 w-4" aria-hidden />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function PublicProfile({ person, isMe, children }: PublicProfileProps) {
  const details = [person.major, person.college].filter(Boolean).join(' · ');
  const hasLinks = Boolean(safeHttpUrl(person.github) || safeHttpUrl(person.linkedin));

  return (
    <article className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar name={person.name} size="lg" className="h-20 w-20 text-2xl" />
        <div className="min-w-0 flex-1">
          <h1 className="text-3xl font-bold leading-tight">{person.name}</h1>
          <p className="mt-1 text-ink-muted">{details || 'No major or college added yet.'}</p>
        </div>
        {isMe && (
          <div className="flex items-center gap-3">
            <Badge tone="primary">This is you</Badge>
            <Link href="/settings" className={buttonStyles({ variant: 'secondary', size: 'sm' })}>
              Edit profile
            </Link>
          </div>
        )}
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          <section aria-labelledby="skills-heading">
            <h2 id="skills-heading" className="mb-3 text-xl font-semibold">
              Skills
            </h2>
            {person.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {person.skills.map((skill) => (
                  <SkillChip key={skill.id} skill={skill} />
                ))}
              </div>
            ) : (
              <p className="text-ink-muted">No skills added yet.</p>
            )}
          </section>

          <section aria-labelledby="interests-heading">
            <h2 id="interests-heading" className="mb-3 text-xl font-semibold">
              Interests
            </h2>
            {person.interestedIn.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {person.interestedIn.map((interest) => (
                  <Badge key={interest}>{interest}</Badge>
                ))}
              </div>
            ) : (
              <p className="text-ink-muted">No interests added yet.</p>
            )}
          </section>

          {hasLinks && (
            <section aria-labelledby="links-heading">
              <h2 id="links-heading" className="mb-3 text-xl font-semibold">
                Links
              </h2>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <ProfileLink label="GitHub" url={person.github} />
                <ProfileLink label="LinkedIn" url={person.linkedin} />
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          {children}
          <Card>
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Lock className="h-5 w-5 text-ink-muted" aria-hidden />
              Contact details
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Contact details are private. They are shared only between people who are on the same
              team.
            </p>
          </Card>
        </div>
      </div>
    </article>
  );
}

export function PublicProfileSkeleton() {
  return (
    <div className="space-y-8" aria-hidden>
      <div className="flex items-center gap-4">
        <Skeleton className="h-20 w-20 rounded-full" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <Skeleton className="h-6 w-24" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-24 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-8 w-28 rounded-full" />
          </div>
        </div>
        <Skeleton className="h-32 rounded-xl" />
      </div>
    </div>
  );
}
