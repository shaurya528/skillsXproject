'use client';

import { useEffect, useState } from 'react';
import { BellOff, CheckCheck, TriangleAlert } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { TabPanel, Tabs } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
  useUnreadCount,
  type NotificationFilter,
} from '../hooks';
import { NotificationItem } from './notification-item';

function NotificationsList({ filter }: { filter: NotificationFilter }) {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, isPlaceholderData, refetch, isRefetching } = useNotifications(
    filter,
    page
  );
  const markRead = useMarkNotificationRead();

  // The last notification on a page was read (in the Unread tab): back to page 1
  useEffect(() => {
    if (data && data.data.length === 0 && data.meta.total > 0 && page > 1) setPage(1);
  }, [data, page]);

  function onMarkRead(id: string) {
    markRead.mutate(id, {
      onError: () => toast.error('Could not mark it as read. Please try again.'),
    });
  }

  if (isPending) {
    return (
      <div className="space-y-3" aria-hidden>
        <Skeleton className="h-[72px] rounded-xl" />
        <Skeleton className="h-[72px] rounded-xl" />
        <Skeleton className="h-[72px] rounded-xl" />
      </div>
    );
  }

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load your notifications"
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
    return filter === 'unread' ? (
      <EmptyState
        icon={CheckCheck}
        title="You are all caught up"
        description="You have no unread notifications."
      />
    ) : (
      <EmptyState
        icon={BellOff}
        title="No notifications yet"
        description="You will see a message here when someone applies to your project, answers your application or invites you."
      />
    );
  }

  return (
    <div className="space-y-4">
      <ul
        aria-busy={isPlaceholderData}
        className={cn('space-y-2 transition-opacity', isPlaceholderData && 'opacity-60')}
      >
        {data.data.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onMarkRead={onMarkRead}
          />
        ))}
      </ul>
      <Pagination
        page={data.meta.page}
        limit={data.meta.limit}
        total={data.meta.total}
        onPageChange={setPage}
      />
    </div>
  );
}

export function NotificationsView({ initialTab }: { initialTab: NotificationFilter }) {
  const [tab, setTab] = useState<NotificationFilter>(initialTab);
  const unread = useUnreadCount();
  const markAll = useMarkAllNotificationsRead();

  async function onMarkAll() {
    try {
      const { updatedCount } = await markAll.mutateAsync();
      toast.success(
        `${updatedCount} ${updatedCount === 1 ? 'notification' : 'notifications'} marked as read`
      );
    } catch {
      toast.error('Could not mark them as read. Please try again.');
    }
  }

  function onTabChange(value: string) {
    setTab(value as NotificationFilter);
    // keep the address in step with the tab, so it can be shared or reloaded
    window.history.replaceState(
      null,
      '',
      value === 'unread' ? '?filter=unread' : window.location.pathname
    );
  }

  const items = [
    { value: 'all', label: 'All' },
    { value: 'unread', label: 'Unread', count: unread.data },
  ];

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <Button
          variant="secondary"
          onClick={onMarkAll}
          loading={markAll.isPending}
          disabled={!unread.data}
        >
          <CheckCheck className="h-4 w-4" aria-hidden />
          Mark all as read
        </Button>
      </div>

      <Tabs items={items} value={tab} onValueChange={onTabChange}>
        <TabPanel value="all">
          <NotificationsList filter="all" />
        </TabPanel>
        <TabPanel value="unread">
          <NotificationsList filter="unread" />
        </TabPanel>
      </Tabs>
    </div>
  );
}
