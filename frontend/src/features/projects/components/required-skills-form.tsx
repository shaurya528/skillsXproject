'use client';

import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { SkillsPicker } from '@/features/skills/components/skills-picker';
import { sameIds } from '@/features/skills/utils';
import { ApiError } from '@/lib/api/errors';
import { useReplaceRequiredSkills } from '../hooks';
import { MAX_REQUIRED_SKILLS } from '../schemas';
import type { Project } from '../types';

export function RequiredSkillsForm({ project }: { project: Project }) {
  const saved = useMemo(() => project.requiredSkills.map((skill) => skill.id), [project.requiredSkills]);
  const [selected, setSelected] = useState<string[]>(saved);
  const [formError, setFormError] = useState<string | null>(null);
  const update = useReplaceRequiredSkills(project.id);

  const isDirty = !sameIds(selected, saved);

  async function onSave() {
    setFormError(null);
    try {
      await update.mutateAsync(selected);
      toast.success('Skills updated');
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <div className="space-y-5">
      <FormAlert message={formError} />
      <SkillsPicker value={selected} onChange={setSelected} max={MAX_REQUIRED_SKILLS} />
      <Button
        size="lg"
        className="w-full sm:w-auto"
        disabled={!isDirty}
        loading={update.isPending}
        onClick={onSave}
      >
        Save skills
      </Button>
    </div>
  );
}
