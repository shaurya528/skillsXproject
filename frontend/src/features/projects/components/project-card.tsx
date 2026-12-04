import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { SkillChip } from '@/features/skills/components/skill-chip';
import type { Project } from '../types';
import { StageBadge } from './status-badges';

const MAX_SKILLS = 5;

export function ProjectCard({ project }: { project: Project }) {
  const hiddenSkills = project.requiredSkills.length - MAX_SKILLS;
  const ownerLine = [project.owner.name, project.owner.major].filter(Boolean).join(' · ');

  return (
    <Card
      interactive
      className="relative flex h-full flex-col focus-within:ring-2 focus-within:ring-primary"
    >
      <CardHeader>
        <div className="min-w-0">
          <CardTitle>
            {/* the link is stretched over the whole card, so the card is one big target */}
            <Link
              href={`/projects/${project.id}`}
              className="after:absolute after:inset-0 hover:text-primary focus-visible:outline-none"
            >
              {project.title}
            </Link>
          </CardTitle>
          <p className="mt-1 truncate text-sm text-ink-muted">by {ownerLine}</p>
        </div>
        <StageBadge stage={project.stage} />
      </CardHeader>

      {project.description && <p className="line-clamp-3 text-sm">{project.description}</p>}

      {project.requiredSkills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {project.requiredSkills.slice(0, MAX_SKILLS).map((skill) => (
            <SkillChip key={skill.id} skill={skill} />
          ))}
          {hiddenSkills > 0 && <Badge>+{hiddenSkills} more</Badge>}
        </div>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <Badge tone="success">
          {project.openSlots} {project.openSlots === 1 ? 'spot' : 'spots'} open
        </Badge>
        {project.domain && <Badge>{project.domain}</Badge>}
      </div>
    </Card>
  );
}
