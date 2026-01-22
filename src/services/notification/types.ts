export const NOTIFICATION_STATUS = {
  SCHEDULED: "SCHEDULED",
  DRAFT: "DRAFT",
  SENT: "SENT",
  MODEL: "MODEL",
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
  sendAt?: string | null;
};

export type CreateNotificationResponse = {
  status: number;
  message: string;
  payload: Notification;
};

// get notification

export type Glowave = {
  _id: string;
  glowaveId: string;
  name: string;
};

export type GetNotificationRequest = {
  q?: string;
  status: NotificationStatus;
  limit?: number;
  page?: number;
};

export type NotificationItem = {
  _id: string;
  notificationId: string;
  glowaves: Glowave[];
  totalSent: number;
  totalProgress: number;
  totalViewed: number;
  totalClicked: number;
  title: string;
  description: string;
  status: NotificationStatus;
  sendAt: string;
};

export type GetNotificationResponse = {
  status: number;
  message: string;
  payload: {
    data: NotificationItem[];
    total: number;
  };
};

// get notification detail
export type GlowaveDetail = {
  _id: string;
  glowaveId: string;
  name: string;
};
export type PayloadGetNotificationDetail = {
  _id: string;
  glowaves: GlowaveDetail[];
  title: string;
  description: string;
  status: NotificationStatus;
  sendAt: string;
};

export type GetNotificationDetailResponse = {
  status: number;
  message: string;
  payload: PayloadGetNotificationDetail;
};

// update notification
export type PayloadUpdateNotification = {
  glowaves: string[];
  title: string;
  description: string;
  status: NotificationStatus;
  sendAt?: string;
};
export type UpdateNotificationRequest = CreateNotificationRequest;

export type PlayloadUpdateNotificationResponse = {
  _id: string;
  team: string;
  glowaves: GlowaveDetail[];
  sender: Sender;
  title: string;
  description: string;
  status: NotificationStatus;
  sendAt: string;
};
export type UpdateNotificationResponse = {
  status: number;
  message: string;
  payload: PlayloadUpdateNotificationResponse;
};

// delete notification
export type DeleteNotificationResponse = {
  status: number;
  message: string;
  payload: string;
};

// create notification template
export type CreateNotificationTemplateRequest = {
  glowaves: string[];
  title: string;
  description: string;
  isPublished: boolean;
};

export type PayloadCreateNotificationTemplate = {
  _id: string;
  glowaves: string[];
  notificationTemplateId: string;
  title: string;
  description: string;
  isPublished: boolean;
};

export type CreateNotificationTemplateResponse = {
  status: number;
  message: string;
  payload: PayloadCreateNotificationTemplate;
};

// get notification template
export type NotificationTemplateItem = {
  _id: string;
  glowaves: GlowaveDetail[];
  title: string;
  description: string;
  isPublished: boolean;
  notificationTemplateId: string;
  totalFollowers: number;
};

export type GetNotificationTemplateRequest = {
  q?: string;
  limit: number;
  page: number;
};

export type GetNotificationTemplateResponse = {
  status: number;
  message: string;
  payload: {
    data: NotificationTemplateItem[];
    total: number;
  };
};

// get notification template detail
export type PayloadGetNotificationTemplateDetail = {
  _id: string;
  glowaves: GlowaveDetail[];
  title: string;
  description: string;
  notificationTemplateId: string;
  isPublished: boolean;
};

export type GetNotificationTemplateDetailResponse = {
  status: number;
  message: string;
  payload: PayloadGetNotificationTemplateDetail;
};

// update notification template

export type PayloadUpdateNotificationTemplate = {
  _id: string;
  glowaves: GlowaveDetail[];
  notificationTemplateId: string;
  title: string;
  description: string;
  isPublished: boolean;
};
export type UpdateNotificationTemplateRequest =
  CreateNotificationTemplateRequest;

export type UpdateNotificationTemplateResponse = {
  status: number;
  message: string;
  payload: PayloadUpdateNotificationTemplate;
};

// delete notification template
export type DeleteNotificationTemplateResponse = {
  status: number;
  message: string;
  payload: string;
};
