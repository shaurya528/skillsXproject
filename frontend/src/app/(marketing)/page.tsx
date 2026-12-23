import type { Metadata } from 'next';
import { LandingFooter } from '@/features/landing/components/landing-footer';
import { LandingHeader } from '@/features/landing/components/landing-header';
import {
  FinalCta,
  Hero,
  HowItWorks,
  PrivacyBand,
  SkillsMarquee,
  TwoPaths,
} from '@/features/landing/components/landing-sections';

export const metadata: Metadata = {
  title: { absolute: 'SkillsX · Find teammates for your projects' },
  description:
    'SkillsX matches college students by skill. Share your project idea, find the people who can build it, or join a project that needs what you know.',
};

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Skip to content
      </a>
      <LandingHeader />
      <main id="main">
        <Hero />
        <HowItWorks />
        <TwoPaths />
        <SkillsMarquee />
        <PrivacyBand />
        <FinalCta />
      </main>
      <LandingFooter />
    </>
  );
}
