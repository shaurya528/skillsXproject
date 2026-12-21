import { api, type Query } from '@/lib/api/client';
import type { Paginated } from '@/lib/api/types';
import type { AppNotification } from './types';

export const getUnreadCount = () => api.get<{ count: number }>('/notifications/unread-count');

export const listNotifications = (query: Query) =>
  api.get<Paginated<AppNotification>>('/notifications', { query });

export const markNotification = (id: string, isRead: boolean) =>
  api.patch<AppNotification>(`/notifications/${id}`, { isRead });

export const markAllNotificationsRead = () =>
  api.patch<{ updatedCount: number }>('/notifications', { all: true, isRead: true });
