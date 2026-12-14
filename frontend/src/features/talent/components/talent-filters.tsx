'use client';

import type { FormEvent } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { controlClasses } from '@/components/ui/form-field';
import { ChosenSkills, SkillsFilterButton } from '@/features/skills/components/skills-filter';
import { cn } from '@/lib/utils';
import {
  CLEAR_TALENT_FILTERS,
  MAX_TALENT_SKILL_FILTERS,
  countActiveTalentFilters,
  type TalentFilters,
} from '../filters';

interface TalentFiltersBarProps {
  filters: TalentFilters;
  onChange: (patch: Partial<TalentFilters>) => void;
}

export function TalentFiltersBar({ filters, onChange }: TalentFiltersBarProps) {
  const activeCount = countActiveTalentFilters(filters);

  // Name, major and college are typed, so they apply on Search or Enter
  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onChange({
      q: String(data.get('q') ?? '').trim(),
      major: String(data.get('major') ?? '').trim(),
      college: String(data.get('college') ?? '').trim(),
    });
  }

  return (
    <div className="space-y-4">
      <form
        key={`${filters.q}|${filters.major}|${filters.college}`}
        role="search"
        onSubmit={onSearch}
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]"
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
            aria-label="Search students by name"
            placeholder="Search by name"
            className={cn(controlClasses(false), 'h-11 pl-10')}
          />
        </div>
        <input
          name="major"
          type="text"
          defaultValue={filters.major}
          aria-label="Filter by major"
          placeholder="Major"
          className={cn(controlClasses(false), 'h-11')}
        />
        <input
          name="college"
          type="text"
          defaultValue={filters.college}
          aria-label="Filter by college"
          placeholder="College"
          className={cn(controlClasses(false), 'h-11')}
        />
        <Button type="submit">Search</Button>
      </form>

      <div className="flex flex-wrap items-center gap-3">
        <SkillsFilterButton
          subject="students"
          skillIds={filters.skillIds}
          match={filters.skillMatch}
          max={MAX_TALENT_SKILL_FILTERS}
          onApply={(ids, match) => onChange({ skillIds: ids, skillMatch: match })}
        />
        {activeCount > 0 && (
          <Button variant="ghost" onClick={() => onChange(CLEAR_TALENT_FILTERS)}>
            Clear filters
          </Button>
        )}
      </div>

      <ChosenSkills
        subject="students"
        skillIds={filters.skillIds}
        match={filters.skillMatch}
        onRemove={(id) => onChange({ skillIds: filters.skillIds.filter((item) => item !== id) })}
      />
    </div>
  );
}
