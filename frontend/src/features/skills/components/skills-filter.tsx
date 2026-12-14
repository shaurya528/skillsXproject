'use client';

import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { Select } from '@/components/ui/select';
import { useSkills } from '../hooks';
import type { Skill, SkillMatch } from '../types';
import { SkillChip } from './skill-chip';
import { SkillsPicker } from './skills-picker';

type Subject = 'projects' | 'students';

// The content of the dialog. It only exists while the dialog is open,
// so it always starts from the current filters.
function SkillsFilterDialog({
  initialIds,
  initialMatch,
  max,
  subject,
  onApply,
}: {
  initialIds: string[];
  initialMatch: SkillMatch;
  max: number;
  subject: Subject;
  onApply: (ids: string[], match: SkillMatch) => void;
}) {
  const [ids, setIds] = useState(initialIds);
  const [match, setMatch] = useState<SkillMatch>(initialMatch);
  const verb = subject === 'projects' ? 'need' : 'have';
  const noun = subject === 'projects' ? 'Projects' : 'Students';

  return (
    <div className="space-y-5">
      <SkillsPicker value={ids} onChange={setIds} max={max} />

      {ids.length > 1 && (
        <Select
          label="Match"
          value={match}
          onChange={(event) => setMatch(event.target.value as SkillMatch)}
        >
          <option value="any">{noun} that {verb} any of these skills</option>
          <option value="all">{noun} that {verb} all of these skills</option>
        </Select>
      )}

      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={() => setIds([])}>
          Clear
        </Button>
        <Button onClick={() => onApply(ids, match)}>Show {subject}</Button>
      </div>
    </div>
  );
}

interface SkillsFilterButtonProps {
  skillIds: string[];
  match: SkillMatch;
  onApply: (ids: string[], match: SkillMatch) => void;
  subject: Subject;
  max?: number;
  className?: string;
}

// A button that opens the skills dialog
export function SkillsFilterButton({
  skillIds,
  match,
  onApply,
  subject,
  max = 10,
  className,
}: SkillsFilterButtonProps) {
  const [open, setOpen] = useState(false);
  const verb = subject === 'projects' ? 'need' : 'have';

  return (
    <>
      <Button variant="secondary" className={className} onClick={() => setOpen(true)}>
        <SlidersHorizontal className="h-4 w-4" aria-hidden />
        Skills: {skillIds.length > 0 ? `${skillIds.length} chosen` : 'any'}
      </Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Filter by skills"
        description={`Show ${subject} that ${verb} these skills.`}
        className="max-h-[90vh] max-w-2xl overflow-y-auto"
      >
        <SkillsFilterDialog
          initialIds={skillIds}
          initialMatch={match}
          max={max}
          subject={subject}
          onApply={(ids, chosenMatch) => {
            onApply(ids, chosenMatch);
            setOpen(false);
          }}
        />
      </Modal>
    </>
  );
}

// The chosen skills as removable chips, shown under a filter bar
export function ChosenSkills({
  skillIds,
  match,
  subject,
  onRemove,
}: {
  skillIds: string[];
  match: SkillMatch;
  subject: Subject;
  onRemove: (id: string) => void;
}) {
  const { data: skills } = useSkills();
  const chosen = skillIds
    .map((id) => skills?.find((skill) => skill.id === id))
    .filter((skill): skill is Skill => Boolean(skill));

  if (chosen.length === 0) return null;

  const verb = subject === 'projects' ? 'Needs' : 'Has';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm text-ink-muted">
        {verb} {match === 'all' && chosen.length > 1 ? 'all' : 'any'} of:
      </span>
      {chosen.map((skill) => (
        <SkillChip key={skill.id} skill={skill} selected onToggle={() => onRemove(skill.id)} />
      ))}
    </div>
  );
}
