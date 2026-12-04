'use client';

import { useMemo, useState } from 'react';
import { Search, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { controlClasses } from '@/components/ui/form-field';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { useSkills } from '../hooks';
import type { Skill } from '../types';
import { SkillChip } from './skill-chip';

interface SkillsPickerProps {
  value: string[]; // the ids of the chosen skills
  onChange: (ids: string[]) => void;
  max?: number;
}

export function SkillsPicker({ value, onChange, max = 30 }: SkillsPickerProps) {
  const { data: skills, isPending, isError, refetch, isRefetching } = useSkills();
  const [search, setSearch] = useState('');

  const selected = useMemo(() => new Set(value), [value]);
  const atMax = value.length >= max;

  // The chosen skills, in the order they were chosen
  const chosen = useMemo(() => {
    const byId = new Map((skills ?? []).map((skill) => [skill.id, skill]));
    return value.map((id) => byId.get(id)).filter((skill): skill is Skill => Boolean(skill));
  }, [skills, value]);

  // The skills that match the search, grouped by category (the API sends them sorted)
  const groups = useMemo(() => {
    const query = search.trim().toLowerCase();
    const visible = (skills ?? []).filter(
      (skill) =>
        !query ||
        skill.name.toLowerCase().includes(query) ||
        (skill.category ?? '').toLowerCase().includes(query)
    );

    const map = new Map<string, Skill[]>();
    for (const skill of visible) {
      const category = skill.category ?? 'Other';
      map.set(category, [...(map.get(category) ?? []), skill]);
    }
    return [...map.entries()];
  }, [skills, search]);

  function toggle(skill: Skill) {
    if (selected.has(skill.id)) {
      onChange(value.filter((id) => id !== skill.id));
    } else if (!atMax) {
      onChange([...value, skill.id]);
    }
  }

  if (isPending) {
    return (
      <div className="space-y-4" aria-hidden>
        <Skeleton className="h-11 w-full rounded-lg" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 12 }, (_, i) => (
            <Skeleton key={i} className="h-10 w-24 rounded-full" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load the skills"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted"
          aria-hidden
        />
        <input
          type="search"
          aria-label="Search skills"
          placeholder="Search skills, for example React"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onKeyDown={(event) => {
            // Enter must not submit a form that contains the picker
            if (event.key === 'Enter') event.preventDefault();
          }}
          className={cn(controlClasses(false), 'h-11 pl-10')}
        />
      </div>

      <div>
        <p className="text-sm font-medium" aria-live="polite">
          {value.length} of {max} selected
        </p>
        {atMax && (
          <p className="mt-1 text-sm text-ink-muted">
            You reached the limit. Remove a skill to add another.
          </p>
        )}
        {chosen.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {chosen.map((skill) => (
              <SkillChip key={skill.id} skill={skill} selected onToggle={toggle} />
            ))}
          </div>
        )}
      </div>

      {groups.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-ink-muted">
          No skill matches &ldquo;{search.trim()}&rdquo;. Skills come from a fixed list, so that
          matching people and projects stays reliable.
        </p>
      ) : (
        <div className="space-y-5">
          {groups.map(([category, items]) => (
            <section key={category} aria-labelledby={`skills-${category}`}>
              <h3
                id={`skills-${category}`}
                className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-muted"
              >
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <SkillChip
                    key={skill.id}
                    skill={skill}
                    selected={selected.has(skill.id)}
                    disabled={atMax && !selected.has(skill.id)}
                    onToggle={toggle}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
