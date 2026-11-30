'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FormAlert } from '@/components/ui/form-alert';
import { Input } from '@/components/ui/input';
import { ApiError } from '@/lib/api/errors';
import { useUpdateContact } from '../hooks';
import { contactSchema, toContactPayload, type ContactValues } from '../schemas';
import type { Contact } from '../types';

const toValues = (contact: Contact): ContactValues => ({
  contactEmail: contact.contactEmail ?? '',
  discord: contact.discord ?? '',
  phone: contact.phone ?? '',
});

export function ContactForm({ contact }: { contact: Contact }) {
  const [formError, setFormError] = useState<string | null>(null);
  const update = useUpdateContact();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: toValues(contact),
  });

  async function onSubmit(values: ContactValues) {
    setFormError(null);
    try {
      const saved = await update.mutateAsync(toContactPayload(values));
      reset(toValues(saved));
      toast.success('Contact details saved');
    } catch (error) {
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  return (
    <Card className="sm:p-6">
      <div className="mb-5 flex gap-3 rounded-xl border border-border bg-surface-muted p-4 text-sm">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
        <p className="text-ink-muted">
          These details are private. They never appear in search, on your public profile or on a
          project page. Only a person you are matched with (the lead of a project you joined, or a
          member who joined your project) can see them, and only while you are on the same team.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <FormAlert message={formError} />

        <Input
          label="Contact email"
          type="email"
          inputMode="email"
          hint="It can be different from the email you log in with."
          error={errors.contactEmail?.message}
          {...register('contactEmail')}
        />
        <Input
          label="Discord"
          hint="Your Discord username."
          error={errors.discord?.message}
          {...register('discord')}
        />
        <Input
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint="Include the country code, for example +91 98765 43210."
          error={errors.phone?.message}
          {...register('phone')}
        />

        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto"
          disabled={!isDirty}
          loading={update.isPending}
        >
          Save contact details
        </Button>
      </form>
    </Card>
  );
}
