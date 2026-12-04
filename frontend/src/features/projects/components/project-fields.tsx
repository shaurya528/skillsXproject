'use client';

import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { MAX_TEAM_SIZE, type ProjectFormValues } from '../schemas';
import { STAGES } from '../types';

interface ProjectFieldsProps {
  register: UseFormRegister<ProjectFormValues>;
  errors: FieldErrors<ProjectFormValues>;
  descriptionLength: number;
  // the smallest team size that can be chosen (when editing, the team that already exists)
  minTeamSize?: number;
}

// The fields of a project, shared by the "new project" form and the edit form
export function ProjectFields({
  register,
  errors,
  descriptionLength,
  minTeamSize = 2,
}: ProjectFieldsProps) {
  const sizes = Array.from({ length: MAX_TEAM_SIZE - minTeamSize + 1 }, (_, i) => minTeamSize + i);

  return (
    <div className="space-y-5">
      <Input
        label="Title"
        required
        placeholder="For example: Campus event finder app"
        error={errors.title?.message}
        {...register('title')}
      />

      <Textarea
        label="Description"
        rows={6}
        placeholder="What are you building, and why? What will teammates work on?"
        hint={`${descriptionLength} / 2000`}
        error={errors.description?.message}
        {...register('description')}
      />

      <Input
        label="Domain"
        placeholder="Web Development"
        hint="The area of the project, for example Web Development or Machine Learning."
        error={errors.domain?.message}
        {...register('domain')}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          label="Stage"
          hint="Where the project is today."
          error={errors.stage?.message}
          {...register('stage')}
        >
          {STAGES.map((stage) => (
            <option key={stage} value={stage}>
              {stage}
            </option>
          ))}
        </Select>

        <Select
          label="Team size"
          hint="How many people, including you."
          error={errors.maxTeamSize?.message}
          {...register('maxTeamSize')}
        >
          {sizes.map((size) => (
            <option key={size} value={String(size)}>
              {size}
            </option>
          ))}
        </Select>
      </div>

      <Input
        label="Repository"
        type="url"
        inputMode="url"
        placeholder="https://github.com/your-name/your-project"
        hint="Optional."
        error={errors.githubUrl?.message}
        {...register('githubUrl')}
      />
    </div>
  );
}
