// Which colours each skill category gets. A category that is not listed stays neutral.
const tones: Record<string, string> = {
  Frontend: 'bg-info-soft text-info',
  Backend: 'bg-primary-soft text-primary',
  Database: 'bg-warning-soft text-warning',
  Mobile: 'bg-cat-violet-soft text-cat-violet',
  'Data/AI': 'bg-cat-rose-soft text-cat-rose',
  Design: 'bg-cat-orange-soft text-cat-orange',
  Infrastructure: 'bg-cat-cyan-soft text-cat-cyan',
  'Development Tools': 'bg-surface-muted text-ink-muted',
  IoT: 'bg-success-soft text-success',
  'Game Development': 'bg-cat-orange-soft text-cat-orange',
};

export const categoryClasses = (category: string | null) =>
  (category && tones[category]) || 'bg-surface-muted text-ink-muted';
