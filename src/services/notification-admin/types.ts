import { NotificationStatus } from "../notification/types";

export type NotificationAdminItem = {
  _id: string;
  title: string;
  description: string;
  url: string;
  notificationId: string;
  status: NotificationStatus;
  sendAt: string;
};
export type GetNotificationAdminRequest = {
  q?: string;
  status: NotificationStatus;
  limit?: number;
  page?: number;
};

export type GetNotificationAdminResponse = {
  status: number;
  message: string;
  payload: {
    data: NotificationAdminItem[];
    total: number;
  };
};
