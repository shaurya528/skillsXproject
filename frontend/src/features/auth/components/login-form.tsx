
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { FormAlert } from '@/components/ui/form-alert';
import { Input } from '@/components/ui/input';
import { signIn } from '@/features/auth/api';
import { getSafeNext } from '@/features/auth/next-url';
import { loginSchema, type LoginValues } from '@/features/auth/schemas';
import { ApiError } from '@/lib/api/errors';

export function LoginForm({ next }: { next?: string }) {
  const [formError, setFormError] = useState<string | null>(null);
  const [redirecting, setRedirecting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(values: LoginValues) {
    setFormError(null);

    try {
      await signIn(values);
      setRedirecting(true);

      // Full page load with fresh authentication cookies
      window.location.assign(getSafeNext(next));
    } catch (error) {
      setRedirecting(false);

      setFormError(
        error instanceof ApiError
          ? error.message
          : 'Something went wrong. Please try again.'
      );
    }
  }

  const registerHref = next
    ? `/register?next=${encodeURIComponent(next)}`
    : '/register';

  const busy = isSubmitting || redirecting;

  return (
    <div className="relative isolate mx-auto w-full max-w-md">

      {/* ================= AMBIENT GLOW ================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]"
      />

      {/* ================= WELCOME SECTION ================= */}

      <div className="mb-8 text-center">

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
          Your workspace awaits
        </p>

        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Welcome back
          <span className="text-primary">.</span>
        </h1>

        <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-ink-muted">
          Great things are built together. Pick up where
          you left off.
        </p>

      </div>

      {/* ================= LOGIN CARD ================= */}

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

          {/* Password */}
          <div className="space-y-2">

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              error={errors.password?.message}
              {...register('password')}
            />

            {/* Password controls */}
            <div className="flex flex-wrap items-center justify-between gap-2">

              <button
                type="button"
                aria-pressed={showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-primary"
              >

                {showPassword ? (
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
                    <path d="m3 3 18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 5.2A11 11 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-2.1 2.8" />
                    <path d="M6.2 6.2C3.5 8 2 12 2 12s4 7 10 7a10 10 0 0 0 5.8-1.8" />
                  </svg>
                ) : (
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
                  </svg>
                )}

                {showPassword ? 'Hide password' : 'Show password'}

              </button>

              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-primary transition-colors hover:underline"
              >
                Forgot password?
              </Link>

            </div>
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
              ? 'Opening your workspace...'
              : isSubmitting
                ? 'Logging in...'
                : 'Log in to your workspace'}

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

        {/* ================= REGISTER SECTION ================= */}

        <div className="mt-7 border-t border-border pt-6">

          <p className="text-center text-sm text-ink-muted">
            New to SkillsXProject?{' '}

            <Link
              href={registerHref}
              className="font-semibold text-primary hover:underline"
            >
              Create an account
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
