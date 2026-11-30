'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { Input } from '@/components/ui/input';
import { confirmPasswordReset, signOut } from '@/features/auth/api';
import { resetPasswordSchema, type ResetPasswordValues } from '@/features/auth/schemas';
import { AuthFormSkeleton } from '@/features/auth/components/auth-form-skeleton';
import { ApiError } from '@/lib/api/errors';

export function ResetPasswordForm() {
  // undefined = still reading the address, null = no usable link, string = the token
  const [token, setToken] = useState<string | null | undefined>(undefined);
  const [done, setDone] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({ resolver: zodResolver(resetPasswordSchema) });

  useEffect(() => {
    // The email link looks like /reset-password#access_token=...&type=recovery
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    const found = params.get('type') === 'recovery' ? params.get('access_token') : null;

    // Take the token out of the address bar, so it does not stay in the history
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    // "current ??" keeps the token if React runs this effect twice in development
    setToken((current) => current ?? found);
  }, []);

  async function onSubmit(values: ResetPasswordValues) {
    if (!token) return;
    setFormError(null);
    try {
      await confirmPasswordReset(token, values.password);
      await signOut().catch(() => undefined); // clear any old cookies in this browser
      setDone(true);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setToken(null); // expired or already used
        return;
      }
      setFormError(
        error instanceof ApiError ? error.message : 'Something went wrong. Please try again.'
      );
    }
  }

  if (token === undefined) return <AuthFormSkeleton fields={1} />;

  if (done) {
    return (
      <div className="text-center" role="status">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="text-lg font-semibold">Password updated</h2>
        <p className="mt-2 text-sm text-ink-muted">
          You have been signed out everywhere. Log in with your new password.
        </p>
        <Link href="/login" className="mt-6 block">
          <Button size="lg" className="w-full" type="button">
            Go to log in
          </Button>
        </Link>
      </div>
    );
  }

  if (token === null) {
    return (
      <div className="text-center" role="alert">
        <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-warning-soft text-warning">
          <LinkIcon className="h-6 w-6" aria-hidden />
        </span>
        <h2 className="text-lg font-semibold">This link does not work</h2>
        <p className="mt-2 text-sm text-ink-muted">
          Reset links work once and expire after about an hour. Ask for a new one.
        </p>
        <Link href="/forgot-password" className="mt-6 block">
          <Button size="lg" className="w-full" type="button">
            Get a new link
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <FormAlert message={formError} />
      <Input
        label="New password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters."
        error={errors.password?.message}
        {...register('password')}
      />
      <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>
        Set new password
      </Button>
    </form>
  );
}
