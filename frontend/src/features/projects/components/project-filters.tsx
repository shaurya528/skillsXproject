'use client';

import { useState, type FormEvent } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { controlClasses } from '@/components/ui/form-field';
import { Modal } from '@/components/ui/modal';
import { Select } from '@/components/ui/select';
import { SkillChip } from '@/features/skills/components/skill-chip';
import { SkillsPicker } from '@/features/skills/components/skills-picker';
import { useSkills } from '@/features/skills/hooks';
import type { Skill } from '@/features/skills/types';
import { cn } from '@/lib/utils';
import {
  CLEAR_FILTERS,
  MAX_SKILL_FILTERS,
  countActiveFilters,
  type ProjectFilters,
  type SkillMatch,
  type Sort,
} from '../filters';
import { STAGES, type Stage } from '../types';

interface ProjectFiltersBarProps {
  filters: ProjectFilters;
  onChange: (patch: Partial<ProjectFilters>) => void;
}

// The content of the "skills" dialog. It only exists while the dialog is open,
// so it starts from the current filters every time.
function SkillsFilterDialog({
  initialIds,
  initialMatch,
  onApply,
}: {
  initialIds: string[];
  initialMatch: SkillMatch;
  onApply: (ids: string[], match: SkillMatch) => void;
}) {
  const [ids, setIds] = useState(initialIds);
  const [match, setMatch] = useState<SkillMatch>(initialMatch);

  return (
    <div className="space-y-5">
      <SkillsPicker value={ids} onChange={setIds} max={MAX_SKILL_FILTERS} />

      {ids.length > 1 && (
        <Select
          label="Match"
          value={match}
          onChange={(event) => setMatch(event.target.value as SkillMatch)}
        >
          <option value="any">Projects that need any of these skills</option>
          <option value="all">Projects that need all of these skills</option>
        </Select>
      )}

      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={() => setIds([])}>
          Clear
        </Button>
        <Button onClick={() => onApply(ids, match)}>Show projects</Button>
      </div>
    </div>
  );
}

export function ProjectFiltersBar({ filters, onChange }: ProjectFiltersBarProps) {
  const [skillsOpen, setSkillsOpen] = useState(false);
  const { data: skills } = useSkills();
  const activeCount = countActiveFilters(filters);

  // Title and domain are typed, so they apply on Search or Enter, not on every key press
  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onChange({
      q: String(data.get('q') ?? '').trim(),
      domain: String(data.get('domain') ?? '').trim(),
    });
  }

  const chosenSkills = filters.skillIds
    .map((id) => skills?.find((skill) => skill.id === id))
    .filter((skill): skill is Skill => Boolean(skill));

  return (
    <div className="space-y-4">
      {/* the key resets the typed text when the address changes (Clear, back button) */}
      <form
        key={`${filters.q}|${filters.domain}`}
        role="search"
        onSubmit={onSearch}
        className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
            aria-hidden
          />
          <input
            name="q"
            type="search"
            defaultValue={filters.q}
            aria-label="Search projects by title"
            placeholder="Search by title"
            className={cn(controlClasses(false), 'h-11 pl-10')}
          />
        </div>
        <input
          name="domain"
          type="text"
          defaultValue={filters.domain}
          aria-label="Filter by domain"
          placeholder="Domain, for example Web Development"
          className={cn(controlClasses(false), 'h-11')}
        />
        <Button type="submit">Search</Button>
      </form>

      <div className="grid grid-cols-2 items-end gap-3 sm:grid-cols-4">
        <Select
          label="Stage"
          placeholder="Any stage"
          value={filters.stage}
          onChange={(event) => onChange({ stage: event.target.value as Stage | '' })}
        >
          {STAGES.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </Select>

        <div>
          <span className="mb-1.5 block text-sm font-medium" aria-hidden>
            Skills
          </span>
          <Button variant="secondary" className="w-full" onClick={() => setSkillsOpen(true)}>
            <SlidersHorizontal className="h-4 w-4" aria-hidden />
            Skills: {filters.skillIds.length > 0 ? `${filters.skillIds.length} chosen` : 'any'}
          </Button>
        </div>

        <Select
          label="Sort by"
          value={filters.sort}
          onChange={(event) => onChange({ sort: event.target.value as Sort })}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </Select>

        {activeCount > 0 && (
          <Button variant="ghost" onClick={() => onChange(CLEAR_FILTERS)}>
            Clear filters
          </Button>
        )}
      </div>

      {chosenSkills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-ink-muted">
            {filters.skillMatch === 'all' && chosenSkills.length > 1 ? 'Needs all of:' : 'Needs any of:'}
          </span>
          {chosenSkills.map((skill) => (
            <SkillChip
              key={skill.id}
              skill={skill}
              selected
              onToggle={() =>
                onChange({ skillIds: filters.skillIds.filter((id) => id !== skill.id) })
              }
            />
          ))}
        </div>
      )}

      <Modal
        open={skillsOpen}
        onClose={() => setSkillsOpen(false)}
        title="Filter by skills"
        description="Show projects that need these skills."
        className="max-h-[90vh] max-w-2xl overflow-y-auto"
      >
        <SkillsFilterDialog
          initialIds={filters.skillIds}
          initialMatch={filters.skillMatch}
          onApply={(ids, match) => {
            onChange({ skillIds: ids, skillMatch: match });
            setSkillsOpen(false);
          }}
        />
      </Modal>
    </div>
  );
}
