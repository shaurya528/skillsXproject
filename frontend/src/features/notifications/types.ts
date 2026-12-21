// One notification, as GET /notifications returns it.
// (Named AppNotification so it never clashes with the browser's own Notification type.)
export interface AppNotification {
  id: string;
  type: string;
  message: string | null;
  relatedProjectId: string | null;
  isRead: boolean;
  createdAt: string;
}
