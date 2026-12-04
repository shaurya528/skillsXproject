'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button, buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FormAlert } from '@/components/ui/form-alert';
import { SkillsPicker } from '@/features/skills/components/skills-picker';
import { ApiError } from '@/lib/api/errors';
import { useCreateProject } from '../hooks';
import {
  MAX_REQUIRED_SKILLS,
  projectSchema,
  toCreateProjectPayload,
  type ProjectFormValues,
} from '../schemas';
import { ProjectFields } from './project-fields';

export function NewProjectForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);
  const create = useCreateProject();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: '',
      description: '',
      domain: '',
      stage: 'Idea',
      maxTeamSize: '4',
      githubUrl: '',
      requiredSkillIds: [],
    },
  });

  const descriptionLength = watch('description').length;

  async function onSubmit(values: ProjectFormValues) {
    setFormError(null);
    try {
      const project = await create.mutateAsync(toCreateProjectPayload(values));
      setRedirecting(true); // keeps the button busy, so it cannot be pressed twice
      toast.success('Project published');
      // replace, so the Back button does not return to an empty form
      router.replace(`/projects/${project.id}`);
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      <FormAlert message={formError} />

      <Card className="sm:p-6">
        <h2 className="mb-5 text-xl font-semibold">About the project</h2>
        <ProjectFields register={register} errors={errors} descriptionLength={descriptionLength} />
      </Card>

      <Card className="sm:p-6">
        <h2 className="text-xl font-semibold">Who do you need?</h2>
        <p className="mb-5 mt-1 text-sm text-ink-muted">
          Choose the skills teammates should have. Students find your project by these.
        </p>
        <Controller
          name="requiredSkillIds"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <SkillsPicker
                value={field.value}
                onChange={field.onChange}
                max={MAX_REQUIRED_SKILLS}
              />
              {fieldState.error && (
                <p role="alert" className="mt-3 text-sm text-danger">
                  {fieldState.error.message}
                </p>
              )}
            </>
          )}
        />
      </Card>

      <div className="space-y-3">
        <p className="text-sm text-ink-muted">
          Your project is visible to every student as soon as you publish it. You can pause or
          close recruiting at any time.
        </p>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link href="/projects" className={buttonStyles({ variant: 'ghost', size: 'lg' })}>
            Cancel
          </Link>
          <Button type="submit" size="lg" loading={create.isPending || redirecting}>
            Publish project
          </Button>
        </div>
      </div>
    </form>
  );
}
