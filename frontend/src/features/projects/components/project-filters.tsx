'use client';

import type { FormEvent } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { controlClasses } from '@/components/ui/form-field';
import { Select } from '@/components/ui/select';
import { ChosenSkills, SkillsFilterButton } from '@/features/skills/components/skills-filter';
import { cn } from '@/lib/utils';
import {
  CLEAR_FILTERS,
  MAX_SKILL_FILTERS,
  countActiveFilters,
  type ProjectFilters,
  type Sort,
} from '../filters';
import { STAGES, type Stage } from '../types';

interface ProjectFiltersBarProps {
  filters: ProjectFilters;
  onChange: (patch: Partial<ProjectFilters>) => void;
}

export function ProjectFiltersBar({ filters, onChange }: ProjectFiltersBarProps) {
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
          <SkillsFilterButton
            subject="projects"
            skillIds={filters.skillIds}
            match={filters.skillMatch}
            max={MAX_SKILL_FILTERS}
            className="w-full"
            onApply={(ids, match) => onChange({ skillIds: ids, skillMatch: match })}
          />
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

      <ChosenSkills
        subject="projects"
        skillIds={filters.skillIds}
        match={filters.skillMatch}
        onRemove={(id) => onChange({ skillIds: filters.skillIds.filter((item) => item !== id) })}
      />
    </div>
  );
}
