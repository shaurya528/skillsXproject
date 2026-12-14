import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { SkillChip } from '@/features/skills/components/skill-chip';
import type { Talent } from '../types';

const MAX_SKILLS = 6;
const MAX_INTERESTS = 3;

export function TalentCard({ person, isMe }: { person: Talent; isMe: boolean }) {
  const details = [person.major, person.college].filter(Boolean).join(' · ');
  const hiddenSkills = person.skills.length - MAX_SKILLS;
  const hiddenInterests = person.interestedIn.length - MAX_INTERESTS;

  return (
    <Card
      interactive
      className="relative flex h-full flex-col focus-within:ring-2 focus-within:ring-primary"
    >
      <div className="flex items-start gap-3">
        <Avatar name={person.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-lg font-semibold">
            {/* the link is stretched over the whole card, so the card is one big target */}
            <Link
              href={`/users/${person.id}`}
              className="after:absolute after:inset-0 hover:text-primary focus-visible:outline-none"
            >
              {person.name}
            </Link>
          </h3>
          <p className="truncate text-sm text-ink-muted">
            {details || 'No major or college added yet'}
          </p>
        </div>
        {isMe && <Badge tone="primary">You</Badge>}
      </div>

      {person.skills.length > 0 ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {person.skills.slice(0, MAX_SKILLS).map((skill) => (
            <SkillChip key={skill.id} skill={skill} />
          ))}
          {hiddenSkills > 0 && <Badge>+{hiddenSkills} more</Badge>}
        </div>
      ) : (
        <p className="mt-4 text-sm text-ink-muted">No skills added yet.</p>
      )}

      {person.interestedIn.length > 0 && (
        <p className="mt-auto flex flex-wrap items-center gap-1.5 pt-4 text-sm text-ink-muted">
          <span>Interested in</span>
          {person.interestedIn.slice(0, MAX_INTERESTS).map((interest) => (
            <Badge key={interest}>{interest}</Badge>
          ))}
          {hiddenInterests > 0 && <span>+{hiddenInterests}</span>}
        </p>
      )}
    </Card>
  );
}

export function TalentFeedSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-2" aria-hidden>
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} className="space-y-3">
          <div className="flex items-center gap-3">
            <Skeleton className="h-14 w-14 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <Skeleton className="h-7 w-20 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-7 w-16 rounded-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}
