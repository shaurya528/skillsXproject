'use client';

import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FormAlert } from '@/components/ui/form-alert';
import { SkillsPicker } from '@/features/skills/components/skills-picker';
import type { Skill } from '@/features/skills/types';
import { ApiError } from '@/lib/api/errors';
import { useUpdateSkills } from '../hooks';

// Same ids, in any order?
const sameIds = (a: string[], b: string[]) =>
  a.length === b.length && a.every((id) => b.includes(id));

export function SkillsForm({ skills }: { skills: Skill[] }) {
  const saved = useMemo(() => skills.map((skill) => skill.id), [skills]);
  const [selected, setSelected] = useState<string[]>(saved);
  const [formError, setFormError] = useState<string | null>(null);
  const update = useUpdateSkills();

  const isDirty = !sameIds(selected, saved);

  async function onSave() {
    setFormError(null);
    try {
      await update.mutateAsync(selected);
      toast.success('Skills saved');
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <Card className="sm:p-6">
      <div className="space-y-5">
        <p className="text-sm text-ink-muted">
          Choose the skills you have. Project leads search by these, so add the ones you would
          like to work with.
        </p>
        <FormAlert message={formError} />
        <SkillsPicker value={selected} onChange={setSelected} />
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
    </Card>
  );
}
