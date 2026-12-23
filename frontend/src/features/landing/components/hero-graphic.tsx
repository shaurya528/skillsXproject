import { Check } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { SkillChip } from '@/features/skills/components/skill-chip';
import type { Skill } from '@/features/skills/types';

const skill = (name: string, category: string): Skill => ({ id: name, name, category });

// A picture of what SkillsX does: a project and a student whose skills match.
// It is decoration only, so screen readers skip all of it.
export function HeroGraphic() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md select-none py-10">
      {/* a slowly turning orbit with a few coloured dots on it */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 animate-orbit text-primary"
      >
        <circle
          cx="200"
          cy="200"
          r="180"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="2"
          strokeDasharray="4 10"
          strokeLinecap="round"
        />
        <circle cx="200" cy="20" r="9" fill="var(--info)" />
        <circle cx="380" cy="200" r="7" fill="var(--warning)" />
        <circle cx="62" cy="327" r="8" fill="var(--cat-rose)" />
        <circle cx="330" cy="330" r="6" fill="var(--primary)" />
      </svg>

      {/* the project */}
      <div className="relative z-10 w-[92%] animate-float rounded-2xl border border-border bg-surface p-5 shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-lg font-semibold">Student Teammate Finder</p>
            <p className="text-sm text-ink-muted">by Aarav · Web Development</p>
          </div>
          <Badge tone="success">Looking for Members</Badge>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <SkillChip skill={skill('React', 'Frontend')} />
          <SkillChip skill={skill('Node.js', 'Backend')} />
          <SkillChip skill={skill('Figma', 'Design')} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge tone="info">Ongoing</Badge>
          <Badge tone="success">2 spots open</Badge>
        </div>
      </div>

      {/* the student */}
      <div className="relative z-10 -mt-3 ml-auto w-[88%] animate-float-slow rounded-2xl border border-border bg-surface p-5 shadow-lg [animation-delay:-3s]">
        <div className="flex items-center gap-3">
          <Avatar name="Priya Sharma" size="lg" />
          <div>
            <p className="font-display text-lg font-semibold">Priya Sharma</p>
            <p className="text-sm text-ink-muted">MCA · Chandigarh University</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <SkillChip skill={skill('Figma', 'Design')} />
          <SkillChip skill={skill('UI/UX Design', 'Design')} />
          <SkillChip skill={skill('React', 'Frontend')} />
        </div>
      </div>

      {/* the match */}
      <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
        <span className="relative flex">
          <span className="absolute inset-0 animate-ping rounded-full bg-success/30" />
          <span className="relative inline-flex items-center gap-1.5 rounded-full bg-success px-3.5 py-1.5 text-sm font-semibold text-white shadow-lg">
            <Check className="h-4 w-4" aria-hidden />
            Skills match
          </span>
        </span>
      </div>

      {/* a few floating chips around the cards */}
      <div className="absolute -right-2 top-1 z-20 hidden animate-float-slow sm:block [animation-delay:-5s]">
        <SkillChip skill={skill('Python', 'Backend')} className="shadow-md" />
      </div>
      <div className="absolute -left-3 bottom-10 z-20 hidden animate-float sm:block [animation-delay:-2s]">
        <SkillChip skill={skill('Flutter', 'Mobile')} className="shadow-md" />
      </div>
      <div className="absolute -right-3 bottom-28 z-0 hidden animate-float sm:block [animation-delay:-4s]">
        <SkillChip skill={skill('Docker', 'Infrastructure')} className="shadow-md" />
      </div>
    </div>
  );
}
