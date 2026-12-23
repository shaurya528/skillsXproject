import { NotFoundView } from '@/components/layout/not-found-view';

// Shown when a page inside the app says "this does not exist" (for example a bad project address).
// It appears inside the app shell, so the navigation stays visible.
export default function AppNotFound() {
  return (
    <NotFoundView
      primary={{ href: '/dashboard', label: 'Go to my dashboard' }}
      secondary={{ href: '/projects', label: 'Discover projects' }}
    />
  );
}
