import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { categoryClasses } from '../category-tones';
import type { Skill } from '../types';

interface SkillChipProps {
  skill: Skill;
  // With onToggle the chip is a button (used when picking skills).
  // Without it, the chip is a plain label (used to show skills on cards).
  onToggle?: (skill: Skill) => void;
  selected?: boolean;
  disabled?: boolean;
  className?: string;
}

export function SkillChip({ skill, onToggle, selected = false, disabled, className }: SkillChipProps) {
  if (!onToggle) {
    return (
      <span
        className={cn(
          'inline-flex items-center rounded-full px-3 py-1 text-sm font-medium',
          categoryClasses(skill.category),
          className
        )}
      >
        {skill.name}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={() => onToggle(skill)}
      className={cn(
        'inline-flex h-10 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-50',
        selected
          ? cn('border-transparent', categoryClasses(skill.category))
          : 'border-border bg-surface text-ink hover:bg-surface-muted',
        className
      )}
    >
      {selected && <Check className="h-4 w-4" aria-hidden />}
      {skill.name}
    </button>
  );
}
