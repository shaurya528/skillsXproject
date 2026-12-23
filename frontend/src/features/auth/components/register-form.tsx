
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { Input } from '@/components/ui/input';
import { signUp } from '@/features/auth/api';
import { registerSchema, type RegisterValues } from '@/features/auth/schemas';
import { ApiError } from '@/lib/api/errors';

// Password strength indicator
function getPasswordStrength(password: string) {
  if (!password) return 0;

  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password) && /[^a-zA-Z0-9]/.test(password)) score++;

  return Math.max(1, score);
}

const strengthLevels = [
  { label: 'Not entered', color: 'bg-border', text: 'text-ink-muted' },
  { label: 'Weak', color: 'bg-red-500', text: 'text-red-500' },
  { label: 'Fair', color: 'bg-amber-500', text: 'text-amber-500' },
  { label: 'Strong', color: 'bg-success', text: 'text-success' },
  { label: 'Very strong', color: 'bg-success', text: 'text-success' },
];

export function RegisterForm({ next }: { next?: string }) {
  const [formError, setFormError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
  });

  const password = watch('password') ?? '';
  const strength = getPasswordStrength(password);
  const strengthLevel = strengthLevels[strength];

  async function onSubmit(values: RegisterValues) {
    setFormError(null);

    try {
      const result = await signUp(values);

      setRedirecting(true);

      // New accounts continue to onboarding
      const onboarding = next
        ? `/onboarding?next=${encodeURIComponent(next)}`
        : '/onboarding';

      window.location.assign(
        result.loggedIn ? onboarding : '/login'
      );

    } catch (error) {
      setRedirecting(false);

      // Email already registered
      if (error instanceof ApiError && error.status === 409) {
        setError('email', {
          message:
            'This email is already registered. Try logging in instead.',
        });

        return;
      }

      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    }
  }

  const loginHref = next
    ? `/login?next=${encodeURIComponent(next)}`
    : '/login';

  const busy = isSubmitting || redirecting;

  return (
    <div className="relative isolate mx-auto w-full max-w-md">

      {/* ================= BACKGROUND GLOW ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]"
      />

      {/* ================= WELCOME SECTION ================= */}

      <div className="mb-7 text-center">

        {/* Brand icon */}
        <div className="relative mx-auto mb-5 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-primary text-white shadow-xl shadow-primary/20">

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent"
          />

          <svg
            aria-hidden="true"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="relative"
          >
            <path d="m12 2 10 5-10 5L2 7l10-5Z" />
            <path d="m2 12 10 5 10-5" />
            <path d="m2 17 10 5 10-5" />
          </svg>

        </div>

        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-primary">
          Your journey starts here
        </p>

        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Build something great
          <span className="text-primary">.</span>
        </h1>

        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
          Join a community of passionate developers,
          creators, and problem solvers.
        </p>

      </div>

      {/* ================= ONBOARDING STEPS ================= */}

      <div
        aria-label="Registration progress"
        className="mb-7 flex items-center justify-center gap-3"
      >

        {/* Step one */}
        <div
          aria-current="step"
          className="flex items-center gap-2"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-md shadow-primary/20">
            1
          </span>

          <span className="text-xs font-semibold text-primary">
            Account
          </span>
        </div>

        {/* Connecting line */}
        <div
          aria-hidden="true"
          className="h-px w-8 bg-border sm:w-12"
        />

        {/* Step two */}
        <div className="flex items-center gap-2">

          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface text-xs font-semibold text-ink-muted">
            2
          </span>

          <span className="text-xs font-medium text-ink-muted">
            Profile setup
          </span>

        </div>
      </div>

      {/* ================= REGISTRATION CARD ================= */}

      <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-xl shadow-primary/5 sm:rounded-3xl sm:p-7">

        {/* Top highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
        />

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-busy={busy}
          className="space-y-5"
        >

          <FormAlert message={formError} />

          {/* Full name */}
          <Input
            label="Full name"
            autoComplete="name"
            placeholder="Enter your full name"
            error={errors.name?.message}
            {...register('name')}
          />

          {/* Email */}
          <Input
            label="Email address"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email')}
          />

          {/* ================= PASSWORD ================= */}

          <div className="space-y-3">

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Create a strong password"
              hint="At least 8 characters."
              error={errors.password?.message}
              {...register('password')}
            />

            {/* Password visibility */}
            <button
              type="button"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-primary"
            >

              <svg
                aria-hidden="true"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />

                {showPassword && (
                  <path d="m3 3 18 18" />
                )}
              </svg>

              {showPassword
                ? 'Hide password'
                : 'Show password'}

            </button>

            {/* ================= PASSWORD STRENGTH ================= */}

            {password.length > 0 && (
              <div className="space-y-2 rounded-xl border border-border bg-primary/[0.02] p-3">

                {/* Strength bars */}
                <div
                  aria-hidden="true"
                  className="grid grid-cols-4 gap-1.5"
                >
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1.5 rounded-full transition-colors duration-300 ${
                        level <= strength
                          ? strengthLevel.color
                          : 'bg-border'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2">

                  <span className="text-[11px] text-ink-muted">
                    Password strength
                  </span>

                  <span
                    aria-live="polite"
                    className={`text-[11px] font-semibold ${strengthLevel.text}`}
                  >
                    {strengthLevel.label}
                  </span>

                </div>

                <p className="text-[11px] leading-relaxed text-ink-muted">
                  Longer, unique passwords with a mix of
                  characters are harder to guess.
                </p>

              </div>
            )}

          </div>

          {/* ================= SUBMIT BUTTON ================= */}

          <Button
            type="submit"
            size="lg"
            loading={busy}
            disabled={busy}
            className="group w-full gap-2 shadow-lg shadow-primary/15 transition-all duration-300 hover:shadow-xl hover:shadow-primary/25"
          >

            {redirecting
              ? 'Preparing your account...'
              : isSubmitting
                ? 'Creating your account...'
                : 'Create my account'}

            {!busy && (
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            )}

          </Button>

        </form>

        {/* ================= LOGIN LINK ================= */}

        <div className="mt-7 border-t border-border pt-6">

          <p className="text-center text-sm text-ink-muted">
            Already have an account?{' '}

            <Link
              href={loginHref}
              className="font-semibold text-primary transition-colors hover:underline"
            >
              Log in
            </Link>

          </p>

        </div>
      </div>

      {/* ================= PRIVACY MESSAGE ================= */}

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-ink-muted">

        <svg
          aria-hidden="true"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>

        <span>Your privacy matters to us.</span>

      </div>

      {/* ================= BACK TO HOME ================= */}

      <div className="mt-5 text-center">

        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-primary"
        >

          <svg
            aria-hidden="true"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform group-hover:-translate-x-1"
          >
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </svg>

          Back to home

        </Link>

      </div>
    </div>
  );
}
