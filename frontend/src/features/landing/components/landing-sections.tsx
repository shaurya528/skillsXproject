import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  Search,
  UserRound,
  Users,
} from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { buttonStyles } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SkillChip } from '@/features/skills/components/skill-chip';
import { HeroGraphic } from './hero-graphic';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* a faint grid of dots that fades out towards the bottom */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [background-image:radial-gradient(var(--border)_1.5px,transparent_1.5px)] [background-size:26px_26px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="inline-flex animate-fade-up items-center rounded-full bg-primary-soft px-3 py-1 text-sm font-medium text-primary">
            Made for college students
          </p>
          <h1 className="mt-5 animate-fade-up text-4xl font-bold leading-[1.05] tracking-tight [animation-delay:100ms] sm:text-5xl lg:text-6xl">
            Find the teammates <span className="text-primary">your project is missing.</span>
          </h1>
          <p className="mt-5 max-w-xl animate-fade-up text-lg text-ink-muted [animation-delay:200ms]">
            SkillsX matches students by what they can do. Share your idea and find the people who
            can build it, or join a project that needs exactly your skills.
          </p>
          <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <Link href="/register" className={buttonStyles({ size: 'lg' })}>
              Get started
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link href="/login" className={buttonStyles({ variant: 'secondary', size: 'lg' })}>
              Log in
            </Link>
          </div>
          <p className="mt-4 animate-fade-up text-sm text-ink-muted [animation-delay:400ms]">
            Free to use. Setting up your profile takes about two minutes.
          </p>
        </div>

        <HeroGraphic />
      </div>
    </section>
  );
}

const STEPS = [
  {
    icon: UserRound,
    title: 'Create your profile',
    text: 'Add your major, your skills and what you would like to build. It takes about two minutes.',
  },
  {
    icon: Search,
    title: 'Find your match',
    text: 'Filter projects by skill, stage and domain, or search students by what they can do.',
  },
  {
    icon: Users,
    title: 'Join and build together',
    text: 'Apply with a message, or accept an invitation. When the lead says yes, you can reach each other.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="reveal text-center text-3xl font-bold">How it works</h2>
        <p className="reveal mx-auto mt-2 max-w-xl text-center text-ink-muted">
          From an idea to a team, in three steps.
        </p>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="reveal relative rounded-2xl border border-border bg-background p-6"
            >
              <span className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {index + 1}
              </span>
              <span className="mt-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-ink-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const PATHS = [
  {
    badge: 'Project leads',
    title: 'I have a project idea',
    points: [
      'Describe your idea and the skills you need.',
      'Review applications, or invite students you find in the talent feed.',
      'Close recruiting when your team is ready.',
    ],
    action: 'Start a project',
  },
  {
    badge: 'Contributors',
    title: 'I want to join a project',
    points: [
      'Show your skills on a profile that others can find.',
      'Filter projects by skill, stage and domain.',
      'Apply with a message, or accept an invitation.',
    ],
    action: 'Find a project',
  },
];

export function TwoPaths() {
  return (
    <section id="for-everyone" className="scroll-mt-20 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="reveal text-center text-3xl font-bold">One account, two ways in</h2>
        <p className="reveal mx-auto mt-2 max-w-xl text-center text-ink-muted">
          You can lead one project and join another at the same time.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PATHS.map((path) => (
            <Card key={path.title} className="reveal flex flex-col sm:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                {path.badge}
              </p>
              <h3 className="mt-2 text-2xl font-bold">{path.title}</h3>
              <ul className="mt-5 space-y-3">
                {path.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                      <Check className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/register"
                className={`${buttonStyles({ variant: 'secondary', size: 'lg' })} mt-8 self-start`}
              >
                {path.action}
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

const SKILLS: [string, string][] = [
  ['React', 'Frontend'],
  ['Node.js', 'Backend'],
  ['Figma', 'Design'],
  ['Python', 'Backend'],
  ['Flutter', 'Mobile'],
  ['Machine Learning', 'Data/AI'],
  ['PostgreSQL', 'Database'],
  ['TypeScript', 'Frontend'],
  ['Docker', 'Infrastructure'],
  ['UI/UX Design', 'Design'],
  ['Django', 'Backend'],
  ['Data Analysis', 'Data/AI'],
  ['Next.js', 'Frontend'],
  ['MongoDB', 'Database'],
  ['Arduino', 'IoT'],
  ['Unity', 'Game Development'],
];

export function SkillsMarquee() {
  const skills = SKILLS.map(([name, category]) => ({ id: name, name, category }));

  return (
    <section aria-labelledby="skills-heading" className="border-y border-border bg-surface py-14">
      <h2 id="skills-heading" className="reveal px-4 text-center text-2xl font-bold">
        The skills your next teammate might have
      </h2>
      <div className="mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {/* the list appears twice, so that moving it by half its width loops without a jump */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-3 pr-3">
              {skills.map((skill) => (
                <li key={skill.id}>
                  <SkillChip skill={skill} className="px-4 py-1.5 text-base" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PrivacyBand() {
  return (
    <section id="privacy" className="scroll-mt-20 py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
        <div className="reveal">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <Lock className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="mt-4 text-3xl font-bold">Your contact details stay yours</h2>
          <p className="mt-3 max-w-xl text-lg text-ink-muted">
            Your email, Discord and phone number never appear in searches or on your profile. They
            unlock only between the lead of a project and a member of that team, and they lock
            again if either of you leaves.
          </p>
        </div>

        {/* an example of a locked contact card */}
        <div
          aria-hidden
          className="reveal mx-auto w-full max-w-sm rounded-2xl border border-border bg-surface p-5 shadow-md"
        >
          <div className="flex items-center gap-3">
            <Avatar name="Rohan Verma" />
            <div>
              <p className="font-semibold">Rohan Verma</p>
              <p className="text-sm text-ink-muted">Applied to Campus Events App</p>
            </div>
          </div>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { icon: Mail, text: 'r••••••@••••••.edu' },
              { icon: MessageCircle, text: '••••••#••••' },
              { icon: Phone, text: '+91 •••••• ••••' },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-ink-muted" aria-hidden />
                <span className="rounded bg-surface-muted px-2 py-1 font-mono text-ink-muted">
                  {text}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 border-t border-border pt-3 text-xs text-ink-muted">
            <Lock className="h-3.5 w-3.5" aria-hidden />
            Visible to teammates only
          </p>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="px-4 pb-20">
      <div className="reveal mx-auto max-w-4xl rounded-3xl bg-primary px-6 py-14 text-center text-white">
        <h2 className="text-3xl font-bold sm:text-4xl">Ready to build with the right people?</h2>
        <p className="mx-auto mt-3 max-w-xl text-white/90">
          Create your profile, pick your skills and see who is looking for you.
        </p>
        <Link
          href="/register"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 text-base font-semibold text-primary transition-colors hover:bg-primary-soft"
        >
          Create your free account
        </Link>
      </div>
    </section>
  );
}
