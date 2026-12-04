'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { ApiError } from '@/lib/api/errors';
import { useUpdateProject } from '../hooks';
import { projectSchema, toUpdateProjectPayload, type ProjectFormValues } from '../schemas';
import type { Project } from '../types';
import { ProjectFields } from './project-fields';

const toValues = (project: Project): ProjectFormValues => ({
  title: project.title,
  description: project.description ?? '',
  domain: project.domain ?? '',
  stage: project.stage,
  maxTeamSize: String(project.maxTeamSize),
  githubUrl: project.githubUrl ?? '',
  // skills are saved in their own card, this value is only here to satisfy the rules
  requiredSkillIds: project.requiredSkills.map((skill) => skill.id),
});

export function ProjectDetailsForm({ project }: { project: Project }) {
  const [formError, setFormError] = useState<string | null>(null);
  const update = useUpdateProject(project.id);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: toValues(project),
  });

  const descriptionLength = watch('description').length;

  async function onSubmit(values: ProjectFormValues) {
    setFormError(null);
    try {
      const saved = await update.mutateAsync(toUpdateProjectPayload(values));
      reset(toValues(saved)); // the form counts as "unchanged" again
      toast.success('Project updated');
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormAlert message={formError} />
      <ProjectFields
        register={register}
        errors={errors}
        descriptionLength={descriptionLength}
        // a team cannot be made smaller than the people already in it
        minTeamSize={Math.max(2, project.memberCount)}
      />
      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={!isDirty}
        loading={update.isPending}
      >
        Save changes
      </Button>
    </form>
  );
}
