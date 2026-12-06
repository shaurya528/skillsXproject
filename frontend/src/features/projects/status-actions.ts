import type { ButtonVariant } from '@/components/ui/button';
import type { Project, ProjectStatus } from './types';

// The same lifecycle as the backend. The backend still checks it: this table only
// decides what the page offers.
export const STATUS_TRANSITIONS: Record<ProjectStatus, ProjectStatus[]> = {
  'Looking for Members': ['Closed'],
  Closed: ['Looking for Members', 'Team Formed'],
  'Team Formed': ['In Progress', 'Looking for Members'],
  'In Progress': ['Completed'],
  Completed: ['Archived'],
  Archived: [],
};

// What each status means, in plain words
export const STATUS_INFO: Record<ProjectStatus, string> = {
  'Looking for Members': 'Your project is visible in Discover and students can apply.',
  Closed:
    'Recruiting is paused. Your project is hidden from Discover. Applications and invitations that are still pending are kept.',
  'Team Formed': 'Your team is complete and recruiting has ended.',
  'In Progress': 'Your team is at work on the project.',
  Completed: 'This project is finished.',
  Archived: 'This project is archived. It can no longer change.',
};

export interface StatusAction {
  to: ProjectStatus;
  button: string; // the text on the button
  title: string; // what the move does, in a few words
  summary: string; // one line under the title
  confirm: string; // what will happen, shown in the confirmation
  variant: ButtonVariant;
  needsFreeSpot?: boolean;
  disabledReason?: string;
}

const ACTIONS: Record<string, Omit<StatusAction, 'disabledReason'>> = {
  'Looking for Members>Closed': {
    to: 'Closed',
    button: 'Close recruitment',
    title: 'Pause recruiting',
    summary: 'Hide the project from Discover. You can reopen it any time.',
    confirm:
      'Your project will disappear from Discover and nobody new can apply. Applications and invitations that are still pending stay as they are. You can reopen recruitment later.',
    variant: 'secondary',
  },
  'Closed>Looking for Members': {
    to: 'Looking for Members',
    button: 'Reopen recruitment',
    title: 'Open recruiting again',
    summary: 'Show the project in Discover again.',
    confirm: 'Your project will appear in Discover again and students can apply.',
    variant: 'primary',
    needsFreeSpot: true,
  },
  'Closed>Team Formed': {
    to: 'Team Formed',
    button: 'Team is formed',
    title: 'Your team is complete',
    summary: 'End recruiting for good.',
    confirm:
      'Recruiting ends. Every pending application will be rejected and every pending invitation cancelled, and those people are notified.',
    variant: 'secondary',
  },
  'Team Formed>Looking for Members': {
    to: 'Looking for Members',
    button: 'Recruit again',
    title: 'A spot is free',
    summary: 'Show the project in Discover again, for the free spots.',
    confirm: 'Your project will appear in Discover again and students can apply for the free spots.',
    variant: 'primary',
    needsFreeSpot: true,
  },
  'Team Formed>In Progress': {
    to: 'In Progress',
    button: 'Start the project',
    title: 'Begin the work',
    summary: 'Mark the project as under way.',
    confirm: 'The project will be marked as in progress.',
    variant: 'primary',
  },
  'In Progress>Completed': {
    to: 'Completed',
    button: 'Mark as completed',
    title: 'Finish the project',
    summary: 'Mark the project as done.',
    confirm: 'The project will be marked as completed.',
    variant: 'primary',
  },
  'Completed>Archived': {
    to: 'Archived',
    button: 'Archive project',
    title: 'Archive the project',
    summary: 'This is final.',
    confirm: 'An archived project can never change its status again. This cannot be undone.',
    variant: 'danger',
  },
};

// The moves the lead can make right now
export function getStatusActions(project: Project): StatusAction[] {
  return STATUS_TRANSITIONS[project.status].map((to) => {
    const action = ACTIONS[`${project.status}>${to}`];
    const blocked = action.needsFreeSpot && project.openSlots === 0;
    return {
      ...action,
      disabledReason: blocked
        ? 'The team is full. Raise the team size under Details, or free a spot first.'
        : undefined,
    };
  });
}
