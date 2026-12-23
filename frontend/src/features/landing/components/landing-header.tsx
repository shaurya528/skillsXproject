
import Link from 'next/link';
import { buttonStyles } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';

const navigation = [
  {
    label: 'How it works',
    href: '#how-it-works',
  },
  {
    label: 'Community',
    href: '#for-everyone',
  },
  {
    label: 'Privacy',
    href: '#privacy',
  },
];

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">

      <div className="relative mx-auto max-w-6xl rounded-2xl border border-border/70 bg-background/85 shadow-sm backdrop-blur-xl">

        {/* Subtle top highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        />

        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">

          {/* ================= BRAND ================= */}

          <Link
            href="/"
            aria-label={`${APP_NAME} home`}
            className="group inline-flex shrink-0 items-center gap-2.5"
          >
            {/* Brand icon */}
            <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-primary text-white shadow-md shadow-primary/20 transition-transform duration-300 group-hover:-rotate-6 sm:h-10 sm:w-10">

              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m12 2 10 5-10 5L2 7l10-5Z" />
                <path d="m2 12 10 5 10-5" />
                <path d="m2 17 10 5 10-5" />
              </svg>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"
              />
            </div>

            {/* Brand name */}
            <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-2xl">
              {APP_NAME}
              <span className="text-primary">.</span>
            </span>
          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative rounded-lg px-4 py-2.5 text-sm font-medium text-ink-muted transition-all duration-200 hover:bg-primary/5 hover:text-primary"
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* ================= AUTH BUTTONS ================= */}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            <Link
              href="/login"
              className={`${buttonStyles({
                variant: 'ghost',
                size: 'sm',
              })} hidden sm:inline-flex`}
            >
              Log in
            </Link>

            <Link
              href="/register"
              className={`${buttonStyles({
                size: 'sm',
              })} group gap-2 shadow-md shadow-primary/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
            >
              <span className="sm:hidden">
                Sign up
              </span>

              <span className="hidden sm:inline">
                Get started
              </span>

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
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </Link>

            {/* ================= MOBILE MENU ================= */}

            <details className="group/menu lg:hidden">

              <summary
                aria-label="Toggle navigation menu"
                className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-lg border border-border text-ink-muted transition-colors hover:bg-primary/5 hover:text-primary [&::-webkit-details-marker]:hidden"
              >

                {/* Hamburger icon */}
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="group-open/menu:hidden"
                >
                  <path d="M4 6h16" />
                  <path d="M4 12h16" />
                  <path d="M4 18h16" />
                </svg>

                {/* Close icon */}
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="hidden group-open/menu:block"
                >
                  <path d="m6 6 12 12" />
                  <path d="M18 6 6 18" />
                </svg>

              </summary>

              {/* Dropdown panel */}
              <div className="absolute inset-x-0 top-full mt-2 rounded-2xl border border-border bg-background p-3 shadow-xl">

                <p className="px-3 pb-2 pt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  Discover
                </p>

                <nav
                  aria-label="Mobile navigation"
                  className="space-y-1"
                >
                  {navigation.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-ink-muted transition-colors hover:bg-primary/5 hover:text-primary"
                    >
                      {item.label}

                      <span aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  ))}
                </nav>

                <div className="my-3 border-t border-border" />

                <div className="grid grid-cols-2 gap-2">

                  <Link
                    href="/login"
                    className={buttonStyles({
                      variant: 'ghost',
                      size: 'sm',
                    })}
                  >
                    Log in
                  </Link>

                  <Link
                    href="/register"
                    className={buttonStyles({
                      size: 'sm',
                    })}
                  >
                    Get started
                  </Link>

                </div>
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  );
}
