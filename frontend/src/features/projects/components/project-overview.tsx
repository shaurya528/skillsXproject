import { ExternalLink } from 'lucide-react';
import { SkillChip } from '@/features/skills/components/skill-chip';
import { safeHttpUrl } from '@/lib/utils';
import type { Project } from '../types';

export function ProjectOverview({ project }: { project: Project }) {
  // a link typed by the lead is only shown if it is a normal web address
  const repositoryUrl = safeHttpUrl(project.githubUrl);

  return (
    <div className="space-y-8">
      <section aria-labelledby="about">
        <h2 id="about" className="mb-2 text-xl font-semibold">
          About this project
        </h2>
        {project.description ? (
          <p className="whitespace-pre-line">{project.description}</p>
        ) : (
          <p className="text-ink-muted">The lead has not added a description yet.</p>
        )}
      </section>

      <section aria-labelledby="skills-needed">
        <h2 id="skills-needed" className="mb-3 text-xl font-semibold">
          Skills needed
        </h2>
        {project.requiredSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {project.requiredSkills.map((skill) => (
              <SkillChip key={skill.id} skill={skill} />
            ))}
          </div>
        ) : (
          <p className="text-ink-muted">The lead has not listed specific skills.</p>
        )}
      </section>

      {repositoryUrl && (
        <section aria-labelledby="links">
          <h2 id="links" className="mb-2 text-xl font-semibold">
            Links
          </h2>
          <a
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
          >
            Project repository
            <ExternalLink className="h-4 w-4" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </section>
      )}
    </div>
  );
}
