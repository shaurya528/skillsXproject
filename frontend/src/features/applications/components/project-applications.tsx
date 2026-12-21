'use client';

import { useEffect, useState } from 'react';
import { Inbox, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ConfirmDialog } from '@/components/ui/confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { TabPanel, Tabs } from '@/components/ui/tabs';
import type { Project } from '@/features/projects/types';
import { ApiError } from '@/lib/api/errors';
import { cn } from '@/lib/utils';
import { useDecideApplication, useProjectApplications } from '../hooks';
import type { ApplicationStatus, ProjectApplication } from '../types';
import { ApplicantCard } from './applicant-card';

const TABS: { value: ApplicationStatus; label: string; empty: string }[] = [
  { value: 'pending', label: 'Pending', empty: 'When students apply, they will show up here.' },
  { value: 'accepted', label: 'Accepted', empty: 'Nobody has been accepted yet.' },
  { value: 'rejected', label: 'Rejected', empty: 'You have not rejected anyone.' },
  { value: 'withdrawn', label: 'Withdrawn', empty: 'Nobody has withdrawn an application.' },
];

interface Decision {
  application: ProjectApplication;
  status: 'accepted' | 'rejected';
}

function ApplicationsList({ project, status }: { project: Project; status: ApplicationStatus }) {
  const [page, setPage] = useState(1);
  const [decision, setDecision] = useState<Decision | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } =
    useProjectApplications(project.id, status, page);
  const decide = useDecideApplication(project.id);

  const requiredSkillIds = project.requiredSkills.map((skill) => skill.id);

  // The last person on a page was decided: go back to the first page
  useEffect(() => {
    if (data && data.data.length === 0 && data.meta.total > 0 && page > 1) setPage(1);
  }, [data, page]);

  function close() {
    if (decide.isPending) return;
    setDecision(null);
    setError(null);
  }

  async function onConfirm() {
    if (!decision) return;
    setError(null);
    try {
      await decide.mutateAsync({ id: decision.application.id, status: decision.status });
      const name = decision.application.applicant?.name ?? 'The student';
      toast.success(
        decision.status === 'accepted' ? `${name} joined your team` : `${name} was rejected`,
        decision.status === 'accepted'
          ? { description: 'Their contact details are now visible on their profile.' }
          : undefined
      );
      setDecision(null);
    } catch (caught) {
      setError(
        caught instanceof ApiError ? caught.message : 'Something went wrong. Please try again.'
      );
    }
  }

  if (isPending) {
    return (
      <div className="space-y-3" aria-hidden>
        <Skeleton className="h-40 rounded-xl" />
        <Skeleton className="h-40 rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load the applications"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  if (data.data.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title="Nothing here"
        description={TABS.find((tab) => tab.value === status)?.empty}
      />
    );
  }

  const applicantName = decision?.application.applicant?.name ?? 'this student';

  return (
    <div className="space-y-4">
      <ul
        aria-busy={isPlaceholderData}
        className={cn('space-y-3 transition-opacity', isPlaceholderData && 'opacity-60')}
      >
        {data.data.map((application) => (
          <ApplicantCard
            key={application.id}
            application={application}
            requiredSkillIds={requiredSkillIds}
            showActions={status === 'pending'}
            canAccept={project.openSlots > 0}
            onDecide={(item, chosen) => setDecision({ application: item, status: chosen })}
          />
        ))}
      </ul>

      <Pagination
        page={data.meta.page}
        limit={data.meta.limit}
        total={data.meta.total}
        onPageChange={setPage}
      />

      <ConfirmDialog
        open={decision !== null}
        onClose={close}
        onConfirm={onConfirm}
        title={
          decision?.status === 'accepted' ? `Accept ${applicantName}?` : `Reject ${applicantName}?`
        }
        description={
          decision?.status === 'accepted'
            ? 'They join your team and are notified. You will see each other\u2019s contact details.'
            : 'They are notified. They can apply again later.'
        }
        confirmLabel={decision?.status === 'accepted' ? 'Accept' : 'Reject'}
        variant={decision?.status === 'accepted' ? 'primary' : 'danger'}
        loading={decide.isPending}
        error={error}
      />
    </div>
  );
}

export function ProjectApplications({ project }: { project: Project }) {
  const [tab, setTab] = useState<ApplicationStatus>('pending');

  // the same request as the Pending tab, so it is only made once
  const pending = useProjectApplications(project.id, 'pending');

  const items = TABS.map((item) => ({
    value: item.value,
    label: item.label,
    count: item.value === 'pending' ? pending.data?.meta.total : undefined,
  }));

  return (
    <Card className="sm:p-6">
      <h2 className="mb-4 text-xl font-semibold">Applications</h2>
      <Tabs items={items} value={tab} onValueChange={(value) => setTab(value as ApplicationStatus)}>
        {TABS.map((item) => (
          <TabPanel key={item.value} value={item.value}>
            <ApplicationsList project={project} status={item.value} />
          </TabPanel>
        ))}
      </Tabs>
    </Card>
  );
}
