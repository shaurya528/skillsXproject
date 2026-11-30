import { useQuery } from '@tanstack/react-query';
import { getUnreadCount } from './api';

export const notificationKeys = {
  all: ['notifications'] as const,
  unreadCount: ['notifications', 'unread-count'] as const,
};

// The number on the bell. It asks again every minute (it pauses while the tab is hidden).
export function useUnreadCount() {
  return useQuery({
    queryKey: notificationKeys.unreadCount,
    queryFn: getUnreadCount,
    refetchInterval: 60_000,
    select: (data) => data.count,
  });
}
