import Link from 'next/link';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SkillChip } from '@/features/skills/components/skill-chip';
import { formatDate } from '@/lib/utils';
import type { ProjectApplication } from '../types';
import { ApplicationStatusBadge } from './application-status-badge';

const MAX_SKILLS = 8;

interface ApplicantCardProps {
  application: ProjectApplication;
  requiredSkillIds: string[]; // the skills the project needs
  showActions: boolean;
  canAccept: boolean; // false when the team is full
  onDecide: (application: ProjectApplication, decision: 'accepted' | 'rejected') => void;
}

export function ApplicantCard({
  application,
  requiredSkillIds,
  showActions,
  canAccept,
  onDecide,
}: ApplicantCardProps) {
  const applicant = application.applicant;
  const name = applicant?.name ?? 'Unknown student';
  const details = [applicant?.major, applicant?.college].filter(Boolean).join(' · ');
  const skills = applicant?.skills ?? [];

  // How many of the skills the project needs does this person have?
  const matching = skills.filter((skill) => requiredSkillIds.includes(skill.id)).length;

  return (
    <li>
      <Card>
        <div className="flex items-start gap-3">
          <Avatar name={name} />
          <div className="min-w-0 flex-1">
            {applicant ? (
              <Link
                href={`/users/${applicant.id}`}
                className="block truncate font-semibold hover:text-primary hover:underline"
              >
                {name}
              </Link>
            ) : (
              <p className="truncate font-semibold">{name}</p>
            )}
            {details && <p className="truncate text-sm text-ink-muted">{details}</p>}
            <p className="text-xs text-ink-muted">Applied {formatDate(application.createdAt)}</p>
          </div>
          <ApplicationStatusBadge status={application.status} />
        </div>

        {requiredSkillIds.length > 0 && (
          <p className="mt-3 text-sm">
            <Badge tone={matching > 0 ? 'success' : 'neutral'}>
              Has {matching} of the {requiredSkillIds.length} skills you need
            </Badge>
          </p>
        )}

        {skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.slice(0, MAX_SKILLS).map((skill) => (
              <SkillChip key={skill.id} skill={skill} />
            ))}
            {skills.length > MAX_SKILLS && <Badge>+{skills.length - MAX_SKILLS} more</Badge>}
          </div>
        )}

        {application.message ? (
          <blockquote className="mt-3 whitespace-pre-line rounded-lg bg-surface-muted px-3 py-2 text-sm">
            {application.message}
          </blockquote>
        ) : (
          <p className="mt-3 text-sm italic text-ink-muted">No message.</p>
        )}

        {showActions && (
          <div className="mt-4 space-y-3 border-t border-border pt-4">
            {!canAccept && (
              <p className="text-sm text-ink-muted">
                The team is full. Raise the team size under Details, or free a spot, to accept more
                people.
              </p>
            )}
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                disabled={!canAccept}
                onClick={() => onDecide(application, 'accepted')}
                aria-label={`Accept ${name}`}
              >
                Accept
              </Button>
              <Button
                variant="secondary"
                onClick={() => onDecide(application, 'rejected')}
                aria-label={`Reject ${name}`}
              >
                Reject
              </Button>
            </div>
          </div>
        )}
      </Card>
    </li>
  );
}
