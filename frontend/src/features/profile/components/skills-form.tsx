'use client';

import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { SkillsPicker } from '@/features/skills/components/skills-picker';
import type { Skill } from '@/features/skills/types';
import { sameIds } from '@/features/skills/utils';
import { ApiError } from '@/lib/api/errors';
import { useUpdateSkills } from '../hooks';
import type { FormVariant } from '../types';

interface SkillsFormProps {
  skills: Skill[];
  variant?: FormVariant;
  onDone?: () => void;
}

export function SkillsForm({ skills, variant = 'settings', onDone }: SkillsFormProps) {
  const saved = useMemo(() => skills.map((skill) => skill.id), [skills]);
  const [selected, setSelected] = useState<string[]>(saved);
  const [formError, setFormError] = useState<string | null>(null);
  const update = useUpdateSkills();

  const isDirty = !sameIds(selected, saved);

  async function onSave() {
    setFormError(null);

    if (variant === 'onboarding' && !isDirty) {
      onDone?.();
      return;
    }

    try {
      await update.mutateAsync(selected);
      toast.success('Skills saved');
      onDone?.();
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <div className="space-y-5">
      {variant === 'settings' && (
        <p className="text-sm text-ink-muted">
          Choose the skills you have. Project leads search by these, so add the ones you would
          like to work with.
        </p>
      )}
      <FormAlert message={formError} />
      <SkillsPicker value={selected} onChange={setSelected} />
      <Button
        size="lg"
        className="w-full sm:w-auto"
        disabled={variant === 'settings' && !isDirty}
        loading={update.isPending}
        onClick={onSave}
      >
        {variant === 'onboarding' ? 'Save and continue' : 'Save skills'}
      </Button>
    </div>
  );
}
