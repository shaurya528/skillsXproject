import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProjectDetailSkeleton } from '@/features/projects/components/project-detail-skeleton';
import { ProjectPage } from './project-page';

export const metadata: Metadata = { title: 'Project' };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Params = Promise<{ projectId: string }>;

// Reads the id from the address inside Suspense (the same rule as the other pages)
async function ProjectContent({ params }: { params: Params }) {
  const { projectId } = await params;
  if (!UUID.test(projectId)) notFound(); // "/projects/abc" never reaches the backend
  return <ProjectPage projectId={projectId} />;
}

export default function ProjectDetailPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
