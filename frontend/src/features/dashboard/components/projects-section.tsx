import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buttonStyles } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import type { MyProject } from '@/features/projects/types';
import { ProjectRow } from './project-row';

interface ProjectsSectionProps {
  id: string;
  title: string;
  total: number;
  items: MyProject[];
  empty: { icon: LucideIcon; title: string; description: string; href: string; label: string };
}

export function ProjectsSection({ id, title, total, items, empty }: ProjectsSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <div className="mb-3 flex items-center gap-2">
        <h2 id={`${id}-title`} className="text-xl font-semibold">
          {title}
        </h2>
        <Badge>{total}</Badge>
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={empty.icon}
          title={empty.title}
          description={empty.description}
          action={
            <Link href={empty.href} className={buttonStyles()}>
              {empty.label}
            </Link>
          }
        />
      ) : (
        <>
          <ul className="space-y-3">
            {items.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </ul>
          {total > items.length && (
            <p className="mt-3 text-sm text-ink-muted">
              Showing the {items.length} most recently updated of {total}.
            </p>
          )}
        </>
      )}
    </section>
  );
}
