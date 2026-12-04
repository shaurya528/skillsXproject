import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProjectDetailSkeleton } from '@/features/projects/components/project-detail-skeleton';
import { ManagePage } from './manage-page';

export const metadata: Metadata = { title: 'Manage project' };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Params = Promise<{ projectId: string }>;

// Reads the id from the address inside Suspense (the same rule as the other pages)
async function ManageContent({ params }: { params: Params }) {
  const { projectId } = await params;
  if (!UUID.test(projectId)) notFound();
  return <ManagePage projectId={projectId} />;
}

export default function ManageProjectPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<ProjectDetailSkeleton />}>
      <ManageContent params={params} />
    </Suspense>
  );
}
