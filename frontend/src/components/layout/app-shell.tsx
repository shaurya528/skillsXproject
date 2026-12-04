import type { ReactNode } from 'react';
import { MobileTabBar } from './mobile-tab-bar';
import { Navbar } from './navbar';
import { Suspense } from "react";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lg"
      >
        Skip to content
      </a>
      <Suspense fallback={null}>
      <Navbar />
      </Suspense>
      <main id="main" className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 md:pb-12 md:pt-8">
        {children}
      </main>
      <Suspense fallback={null}>
        <MobileTabBar />
      </Suspense>
    </>
  );
}
