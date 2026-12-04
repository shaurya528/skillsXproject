'use client';

import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { Input } from '@/components/ui/input';
import { TagInput } from '@/components/ui/tag-input';
import { ApiError } from '@/lib/api/errors';
import { useUpdateProfile } from '../hooks';
import { profileSchema, toProfilePayload, type ProfileValues } from '../schemas';
import type { FormVariant, Profile } from '../types';

const toValues = (profile: Profile): ProfileValues => ({
  name: profile.name,
  college: profile.college ?? '',
  major: profile.major ?? '',
  interestedIn: profile.interestedIn ?? [],
  github: profile.github ?? '',
  linkedin: profile.linkedin ?? '',
});

interface ProfileFormProps {
  profile: Profile;
  variant?: FormVariant;
  onDone?: () => void;
}

export function ProfileForm({ profile, variant = 'settings', onDone }: ProfileFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const update = useUpdateProfile();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: toValues(profile),
  });

  async function onSubmit(values: ProfileValues) {
    setFormError(null);

    // In the first-time setup, "Save and continue" with nothing changed just moves on
    if (variant === 'onboarding' && !isDirty) {
      onDone?.();
      return;
    }

    try {
      const saved = await update.mutateAsync(toProfilePayload(values));
      reset(toValues(saved)); // the form counts as "unchanged" again
      toast.success('Profile saved');
      onDone?.();
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <FormAlert message={formError} />

      <Input
        label="Full name"
        required
        autoComplete="name"
        error={errors.name?.message}
        {...register('name')}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="College"
          autoComplete="organization"
          error={errors.college?.message}
          {...register('college')}
        />
        <Input
          label="Major"
          hint="For example MCA or B.Tech CSE."
          error={errors.major?.message}
          {...register('major')}
        />
      </div>

      <Controller
        name="interestedIn"
        control={control}
        render={({ field, fieldState }) => (
          <TagInput
            label="Interests"
            hint="Press Enter after each one, for example Web development."
            placeholder="Add an interest"
            value={field.value}
            onChange={field.onChange}
            error={fieldState.error?.message}
          />
        )}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="GitHub"
          type="url"
          inputMode="url"
          placeholder="https://github.com/your-name"
          error={errors.github?.message}
          {...register('github')}
        />
        <Input
          label="LinkedIn"
          type="url"
          inputMode="url"
          placeholder="https://linkedin.com/in/your-name"
          error={errors.linkedin?.message}
          {...register('linkedin')}
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full sm:w-auto"
        disabled={variant === 'settings' && !isDirty}
        loading={update.isPending}
      >
        {variant === 'onboarding' ? 'Save and continue' : 'Save changes'}
      </Button>
    </form>
  );
}
