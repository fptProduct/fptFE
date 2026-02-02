import { NotificationStatus, Sender } from "../notification/types";
import { SendType } from "../user/types";

export type NotificationAdminItem = {
  _id: string;
  title: string;
  description: string;
  content?: string;
  url: string;
  notificationId: string;
  status: NotificationStatus;
  sendAt: string;
  sendType?: "SYSTEM_MARKETING" | "SYSTEM_NEWS";
  receiveTypes: ReceiveType[];
  sentCount: number;
  totalSent?: number;
  totalClicked?: number;
};
export type GetNotificationAdminRequest = {
  q?: string;
  status: NotificationStatus;
  limit?: number;
  page?: number;
  sendType: "SYSTEM_MARKETING" | "SYSTEM_NEWS";
};

export type GetNotificationAdminResponse = {
  status: number;
  message: string;
  payload: {
    data: NotificationAdminItem[];
    total: number;
  };
};

export type ReceiveType = "C" | "R";

// create notification
export type CreateNotificationAdminRequest = {
  title: string;
  description: string;
  content?: string | null;
  sendType: "SYSTEM_MARKETING" | "SYSTEM_NEWS";
  url?: string;
  status: NotificationStatus;
  sendAt?: string | null;
  receiveTypes?: ReceiveType[] | null;
};

export type PayloadCreateNotificationAdmin = {
  _id: string;
  glowaves: string[];
  sender: Sender;
  sendType: SendType;
  title: string;
  description: string;
  url: string;
  notificationId: string;
  status: NotificationStatus;
  sendAt: string;
  receiveTypes: ReceiveType[];
  content: string;
};

export type CreateNotificationAdminResponse = {
  status: number;
  message: string;
  payload: PayloadCreateNotificationAdmin;
};

// notification detail
export type GetNotificationAdminDetailResponse = {
  status: number;
  message: string;
  payload: NotificationAdminItem;
};

// update notification
export type UpdateNotificationAdminRequest = CreateNotificationAdminRequest;

export type UpdateNotificationAdminResponse = CreateNotificationAdminResponse;

// delete notification
export type DeleteNotificationAdminResponse = {
  status: number;
  message: string;
  payload: string;
};

// receiver count

export type GetReceiverCountResponse = {
  status: number;
  message: string;
  payload: number;
};
