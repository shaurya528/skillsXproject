import {
  Bell,
  CircleCheck,
  CircleX,
  Inbox,
  LogOut,
  Mail,
  MailX,
  Undo2,
  UserCheck,
  UserMinus,
  UserX,
  type LucideIcon,
} from 'lucide-react';

export type NotificationTone = 'primary' | 'success' | 'danger' | 'warning' | 'neutral';

export const toneClasses: Record<NotificationTone, string> = {
  primary: 'bg-primary-soft text-primary',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  warning: 'bg-warning-soft text-warning',
  neutral: 'bg-surface-muted text-ink-muted',
};

interface NotificationMeta {
  icon: LucideIcon;
  tone: NotificationTone;
  // where the notification leads (null: nowhere, for example the project no longer exists)
  href: (projectId: string | null) => string | null;
}

const manage = (projectId: string | null) => (projectId ? `/projects/${projectId}/manage` : null);

// One entry for every kind of notification your database triggers create
const META: Record<string, NotificationMeta> = {
  application_received: { icon: Inbox, tone: 'primary', href: manage },
  application_withdrawn: { icon: Undo2, tone: 'neutral', href: manage },
  application_accepted: {
    icon: CircleCheck,
    tone: 'success',
    href: (projectId) => (projectId ? `/projects/${projectId}` : null),
  },
  application_rejected: {
    icon: CircleX,
    tone: 'danger',
    href: () => '/applications?status=rejected',
  },
  invitation_received: {
    icon: Mail,
    tone: 'primary',
    href: () => '/invitations?status=pending',
  },
  invitation_accepted: { icon: UserCheck, tone: 'success', href: manage },
  invitation_declined: { icon: UserX, tone: 'danger', href: manage },
  invitation_cancelled: {
    icon: MailX,
    tone: 'neutral',
    href: () => '/invitations?status=cancelled',
  },
  // after a removal the project may be hidden from you, so the dashboard is the safe place
  member_removed: { icon: UserMinus, tone: 'warning', href: () => '/dashboard' },
  member_left: { icon: LogOut, tone: 'neutral', href: manage },
};

// A kind we don't know (for example one added to the database later) still shows up, as a plain bell
const FALLBACK: NotificationMeta = { icon: Bell, tone: 'neutral', href: () => null };

export const getNotificationMeta = (type: string): NotificationMeta => META[type] ?? FALLBACK;
