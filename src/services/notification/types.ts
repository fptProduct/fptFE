export const NOTIFICATION_STATUS = {
  SCHEDULED: "SCHEDULED",
  DRAFT: "DRAFT",
  SENT: "SENT",
} as const;

export type NotificationStatus =
  (typeof NOTIFICATION_STATUS)[keyof typeof NOTIFICATION_STATUS];

export type Sender = "GLOWAVE" | "SYSTEM";
export type Notification = {
  _id: string;
  team: string;
  glowaves: string[];
  sender: Sender;
  title: string;
  description: string;
  status: NotificationStatus;
  sendAt: string;
};
export type CreateNotificationRequest = {
  glowaves: string[];
  title: string;
  description: string;
  status: NotificationStatus;
  sendAt?: string;
};

export type CreateNotificationResponse = {
  status: number;
  message: string;
  payload: Notification;
};
