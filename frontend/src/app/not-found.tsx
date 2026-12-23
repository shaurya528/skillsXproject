import { NotFoundView } from '@/components/layout/not-found-view';

// Shown for any address that does not exist
export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center">
      <NotFoundView
        primary={{ href: '/', label: 'Go to the home page' }}
        secondary={{ href: '/login', label: 'Log in' }}
      />
    </main>
  );
}
