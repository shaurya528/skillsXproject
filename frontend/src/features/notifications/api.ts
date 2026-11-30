import { api } from '@/lib/api/client';

export const getUnreadCount = () => api.get<{ count: number }>('/notifications/unread-count');
