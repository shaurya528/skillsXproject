import { Badge, type BadgeTone } from '@/components/ui/badge';
import type { ProjectStatus, Stage } from '../types';

const stageTones: Record<Stage, BadgeTone> = {
  Idea: 'neutral',
  Ongoing: 'info',
  'Final Phase': 'primary',
};

const statusTones: Record<ProjectStatus, BadgeTone> = {
  'Looking for Members': 'success',
  Closed: 'warning',
  'Team Formed': 'primary',
  'In Progress': 'info',
  Completed: 'neutral',
  Archived: 'neutral',
};

export function StageBadge({ stage }: { stage: Stage }) {
  return <Badge tone={stageTones[stage]}>{stage}</Badge>;
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return <Badge tone={statusTones[status]}>{status}</Badge>;
}
