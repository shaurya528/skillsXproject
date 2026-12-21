import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getUnreadCount,
  listNotifications,
  markAllNotificationsRead,
  markNotification,
} from './api';

export const notificationKeys = {
  all: ['notifications'] as const,
  unreadCount: ['notifications', 'unread-count'] as const,
  list: (query: object) => ['notifications', 'list', query] as const,
};

export const NOTIFICATIONS_PAGE_SIZE = 15;
export type NotificationFilter = 'all' | 'unread';

// The number on the bell. It asks again every minute (it pauses while the tab is hidden).
export function useUnreadCount() {
  return useQuery({
    queryKey: notificationKeys.unreadCount,
    queryFn: getUnreadCount,
    refetchInterval: 60_000,
    select: (data) => data.count,
  });
}

// My notifications (all, or only the unread ones), one page at a time
export function useNotifications(filter: NotificationFilter, page = 1) {
  const query = {
    isRead: filter === 'unread' ? false : undefined,
    page,
    limit: NOTIFICATIONS_PAGE_SIZE,
  };
  return useQuery({
    queryKey: notificationKeys.list(query),
    queryFn: () => listNotifications(query),
    placeholderData: keepPreviousData,
  });
}

// Every notification key starts with "notifications", so one refresh updates
// the lists AND the number on the bell
export function useMarkNotificationRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => markNotification(id, true),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  });
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  });
}
