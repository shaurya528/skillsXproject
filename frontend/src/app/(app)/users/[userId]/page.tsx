import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PublicProfileSkeleton } from '@/features/talent/components/public-profile';
import { UserPage } from './user-page';

export const metadata: Metadata = { title: 'Profile' };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Params = Promise<{ userId: string }>;

// Reads the id from the address inside Suspense (the same rule as the other pages)
async function UserContent({ params }: { params: Params }) {
  const { userId } = await params;
  if (!UUID.test(userId)) notFound(); // "/users/abc" never reaches the backend
  return <UserPage userId={userId} />;
}

export default function UserProfilePage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<PublicProfileSkeleton />}>
      <UserContent params={params} />
    </Suspense>
  );
}
