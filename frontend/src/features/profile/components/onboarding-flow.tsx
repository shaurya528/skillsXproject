'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { getSafeNext } from '@/features/auth/next-url';
import { cn } from '@/lib/utils';
import { useMe } from '../hooks';
import { ContactForm } from './contact-form';
import { ProfileForm } from './profile-form';
import { SkillsForm } from './skills-form';

const STEPS = [
  { title: 'About you', description: 'Your college, major and interests help people see who you are.' },
  { title: 'Your skills', description: 'Pick what you can do. Project leads search by skills.' },
  { title: 'Contact details', description: 'Shared only with the people you team up with.' },
];

export function OnboardingFlow({ next }: { next?: string }) {
  const router = useRouter();
  const { data, isPending, isError, refetch, isRefetching } = useMe();
  const [step, setStep] = useState(0);

  const isLast = step === STEPS.length - 1;

  function finish() {
    toast.success('You are all set. Welcome to SkillsX!');
    router.replace(getSafeNext(next));
  }

  const goNext = () => (isLast ? finish() : setStep((current) => current + 1));
  const goBack = () => setStep((current) => Math.max(0, current - 1));

  if (isPending) return <Skeleton className="h-[32rem] rounded-xl" />;

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load your profile"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  const firstName = data.profile.name.split(' ')[0] || 'there';
  const current = STEPS[step];

  return (
    <div>
      <ol aria-label="Setup progress" className="mb-8 flex items-center gap-2">
        {STEPS.map((item, index) => (
          <li
            key={item.title}
            aria-current={index === step ? 'step' : undefined}
            className="flex flex-1 items-center gap-2 last:flex-none"
          >
            <span
              className={cn(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold',
                index < step && 'bg-primary text-white',
                index === step && 'border-2 border-primary text-primary',
                index > step && 'border border-border text-ink-muted'
              )}
            >
              {index < step ? <Check className="h-4 w-4" aria-hidden /> : index + 1}
            </span>
            <span
              className={cn(
                'hidden text-sm font-medium sm:inline',
                index === step ? 'text-ink' : 'text-ink-muted'
              )}
            >
              {item.title}
            </span>
            {index < STEPS.length - 1 && <span className="h-px flex-1 bg-border" aria-hidden />}
          </li>
        ))}
      </ol>

      <header className="mb-5">
        <p className="text-sm font-medium text-primary">
          Step {step + 1} of {STEPS.length}
        </p>
        <h1 className="mt-1 text-3xl font-bold">
          {step === 0 ? `Welcome to SkillsX, ${firstName}` : current.title}
        </h1>
        <p className="mt-1 text-ink-muted">{current.description}</p>
      </header>

      <Card className="sm:p-6">
        {step === 0 && (
          <ProfileForm key="profile" variant="onboarding" profile={data.profile} onDone={goNext} />
        )}
        {step === 1 && (
          <SkillsForm key="skills" variant="onboarding" skills={data.skills} onDone={goNext} />
        )}
        {step === 2 && (
          <ContactForm key="contact" variant="onboarding" contact={data.contact} onDone={goNext} />
        )}
      </Card>

      <div className="mt-4 flex items-center justify-between">
        {step > 0 ? (
          <Button variant="ghost" onClick={goBack}>
            Back
          </Button>
        ) : (
          <span />
        )}
        <Button variant="ghost" onClick={goNext}>
          {isLast ? 'Skip and finish' : 'Skip for now'}
        </Button>
      </div>
    </div>
  );
}
