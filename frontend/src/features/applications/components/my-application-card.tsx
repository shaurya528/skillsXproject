import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { buttonStyles } from '@/components/ui/button';
import { StageBadge, StatusBadge } from '@/features/projects/components/status-badges';
import { formatDate } from '@/lib/utils';
import type { ApplicationStatus, MyApplication } from '../types';
import { ApplicationStatusBadge } from './application-status-badge';
import { WithdrawButton } from './withdraw-button';

// What each status means for the applicant
const STATUS_TEXT: Record<ApplicationStatus, string> = {
  pending: 'Waiting for the lead\u2019s answer. You will get a notification.',
  accepted: 'You joined this team.',
  rejected:
    'The lead did not accept this application. You can apply again if the project is still open.',
  withdrawn: 'You withdrew this application.',
};

export function MyApplicationCard({ application }: { application: MyApplication }) {
  const project = application.project;
  const subtitle = project
    ? `Led by ${project.owner.name}${project.domain ? ` · ${project.domain}` : ''}`
    : null;

  return (
    <li>
      <Card>
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {project ? (
              <Link
                href={`/projects/${project.id}`}
                className="block truncate font-display text-lg font-semibold hover:text-primary"
              >
                {project.title}
              </Link>
            ) : (
              <p className="font-display text-lg font-semibold">This project is no longer available</p>
            )}
            {subtitle && <p className="mt-0.5 truncate text-sm text-ink-muted">{subtitle}</p>}
          </div>
          <ApplicationStatusBadge status={application.status} />
        </div>

        {project && (
          <div className="mt-3 flex flex-wrap gap-2">
            <StatusBadge status={project.status} />
            <StageBadge stage={project.stage} />
          </div>
        )}

        <p className="mt-3 text-sm text-ink-muted">{STATUS_TEXT[application.status]}</p>

        {application.message && (
          <div className="mt-3">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Your message
            </p>
            <blockquote className="mt-1 whitespace-pre-line rounded-lg bg-surface-muted px-3 py-2 text-sm">
              {application.message}
            </blockquote>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-xs text-ink-muted">
            Applied {formatDate(application.createdAt)}
            {application.status !== 'pending' && ` · Updated ${formatDate(application.updatedAt)}`}
          </p>
          <div className="flex flex-wrap gap-2">
            {application.status === 'pending' && project && (
              <WithdrawButton applicationId={application.id} projectTitle={project.title} />
            )}
            {project && (
              <Link
                href={`/projects/${project.id}`}
                className={buttonStyles({ variant: 'secondary', size: 'sm' })}
              >
                View project
              </Link>
            )}
          </div>
        </div>
      </Card>
    </li>
  );
}
