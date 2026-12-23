
import Link from 'next/link';
import { APP_NAME } from '@/lib/constants';

const footerLinks = [
  {
    title: 'Discover',
    links: [
      { label: 'Explore projects', href: '/projects' },
      { label: 'Find teammates', href: '/talent' },
      { label: 'Create a project', href: '/projects/new' },
    ],
  },
  {
    title: 'Workspace',
    links: [
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Applications', href: '/applications' },
      { label: 'Invitations', href: '/invitations' },
      { label: 'Notifications', href: '/notifications' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Log in', href: '/login' },
      { label: 'Create an account', href: '/register' },
      { label: 'Settings', href: '/settings' },
    ],
  },
];

export function LandingFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 sm:pt-16">

        {/* ================= CTA SECTION ================= */}

        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-primary/5 px-6 py-12 sm:px-12 sm:py-16">

          {/* Background glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full bg-primary/15 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-[100px]"
          />

          {/* Decorative grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative max-w-2xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary sm:text-xs">
                The future is collaborative
              </span>
            </div>

            <h2 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Don't just dream it.
              <span className="mt-1 block text-primary">
                Build it together.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
              Find the right teammates, discover exciting
              projects, and turn your skills into something
              meaningful.
            </p>

            {/* CTA buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25"
              >
                Get started for free

                <svg
                  aria-hidden="true"
                  width="16"
                  height="16"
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

              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-xl border border-border bg-surface/60 px-6 py-3.5 text-sm font-semibold text-ink transition-all duration-300 hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
              >
                Explore projects
              </Link>

            </div>
          </div>
        </div>

        {/* ================= MAIN FOOTER ================= */}

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:py-16 lg:grid-cols-5">

          {/* Brand information */}
          <div className="col-span-2">

            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white shadow-lg shadow-primary/15">
                S
              </div>

              <span className="font-display text-2xl font-bold tracking-tight text-ink">
                {APP_NAME}
                <span className="text-primary">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-ink-muted">
              Where talent meets opportunity. A collaborative
              space for the next generation of builders,
              innovators, and problem solvers.
            </p>

            <div className="mt-6 flex items-center gap-2.5">

              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>

              <span className="text-xs font-medium text-ink-muted">
                Made for the builder in you.
              </span>

            </div>
          </div>

          {/* Navigation columns */}
          {footerLinks.map((section) => (
            <nav
              key={section.title}
              aria-label={`${section.title} footer navigation`}
            >
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.15em] text-ink">
                {section.title}
              </h3>

              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors duration-200 hover:text-primary"
                    >
                      {link.label}

                      <svg
                        aria-hidden="true"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="-translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* ================= BOTTOM BAR ================= */}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 text-center sm:flex-row sm:text-left">

        <p className="text-xs text-ink-muted">
  © 2026 {APP_NAME}. All rights reserved.
</p>

          <div className="flex items-center gap-3 text-xs font-medium text-ink-muted">
            <span>Connect</span>
            <span className="h-1 w-1 rounded-full bg-primary" />
            <span>Collaborate</span>
            <span className="h-1 w-1 rounded-full bg-primary" />
            <span>Create</span>
          </div>

          <p className="flex items-center gap-1.5 text-xs text-ink-muted">
            Built for developers
            <span className="text-primary">♥</span>
          </p>

        </div>

        {/* ================= BRAND WATERMARK ================= */}

        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden"
        >
          <p className="whitespace-nowrap text-center font-display text-[11vw] font-bold leading-[0.9] tracking-tighter text-primary/[0.07] sm:text-[11.5vw] lg:text-[130px]">
            {APP_NAME}
          </p>
        </div>

      </div>
    </footer>
  );
}
