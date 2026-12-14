import { Badge, type BadgeTone } from '@/components/ui/badge';
import type { InvitationStatus } from '../types';

const tones: Record<InvitationStatus, BadgeTone> = {
  pending: 'warning',
  accepted: 'success',
  declined: 'danger',
  cancelled: 'neutral',
};

const labels: Record<InvitationStatus, string> = {
  pending: 'Pending',
  accepted: 'Accepted',
  declined: 'Declined',
  cancelled: 'Cancelled',
};

export function InvitationStatusBadge({ status }: { status: InvitationStatus }) {
  return <Badge tone={tones[status]}>{labels[status]}</Badge>;
}
