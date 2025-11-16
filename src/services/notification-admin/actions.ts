import axios from "@/lib/axios";

import { NotificationAdminEndPoints } from "./constants";
import {
  CreateNotificationAdminRequest,
  CreateNotificationAdminResponse,
  DeleteNotificationAdminResponse,
  GetNotificationAdminDetailResponse,
  GetNotificationAdminRequest,
  GetNotificationAdminResponse,
  GetReceiverCountResponse,
  ReceiveType,
  UpdateNotificationAdminRequest,
  UpdateNotificationAdminResponse,
} from "./types";

export const NotificationAdminActions = {
  GetNotificationAdmin: async (data: GetNotificationAdminRequest) => {
    const res = await axios.get<GetNotificationAdminResponse>(
      NotificationAdminEndPoints.GetNotificationAdmin,
      {
        params: data,
      },
    );
    return res.data;
  },

  CreateNotificationAdmin: async (data: CreateNotificationAdminRequest) => {
    const res = await axios.post<CreateNotificationAdminResponse>(
      NotificationAdminEndPoints.CreateNotificationAdmin,
      data,
    );
    return res.data;
  },

  GetNotificationAdminDetail: async (id: string) => {
    const res = await axios.get<GetNotificationAdminDetailResponse>(
      NotificationAdminEndPoints.GetNotificationAdminDetail.replace(
        ":notificationId",
        id,
      ),
    );
    return res.data;
  },

  UpdateNotificationAdmin: async (
    id: string,
    data: UpdateNotificationAdminRequest,
  ) => {
    const res = await axios.put<UpdateNotificationAdminResponse>(
      NotificationAdminEndPoints.UpdateNotificationAdmin.replace(
        ":notificationId",
        id,
      ),
      data,
    );
    return res.data;
  },

  DeleteNotificationAdmin: async (id: string) => {
    const res = await axios.delete<DeleteNotificationAdminResponse>(
      NotificationAdminEndPoints.DeleteNotificationAdmin.replace(
        ":notificationId",
        id,
      ),
    );
    return res.data;
  },

  GetReceiverCount: async (receiveType: ReceiveType) => {
    const res = await axios.get<GetReceiverCountResponse>(
      NotificationAdminEndPoints.GetReceiverCount,
      {
        params: {
          receiveType,
        },
      },
    );
    return res.data;
  },
};
