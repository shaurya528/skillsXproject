import type { Metadata } from 'next';
import { NewProjectForm } from '@/features/projects/components/new-project-form';

export const metadata: Metadata = { title: 'Start a project' };

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Start a project</h1>
        <p className="mt-1 text-ink-muted">
          Describe your idea and the skills you need. Students who match will find it in Discover.
        </p>
      </header>
      <NewProjectForm />
    </div>
  );
}
