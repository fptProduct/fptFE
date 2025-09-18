import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { NotificationEndPoints } from "./constants";
import {
  CreateNotificationRequest,
  CreateNotificationResponse,
  GetNotificationDetailResponse,
  GetNotificationRequest,
  GetNotificationResponse,
} from "./types";

export const NotificationActions = {
  CreateNotification: async (data: CreateNotificationRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.post<CreateNotificationResponse>(
      NotificationEndPoints.CreateNotification.replace(":id", user!.team),
      data,
    );
    return res.data;
  },

  GetNotification: async (data: GetNotificationRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetNotificationResponse>(
      NotificationEndPoints.GetNotification.replace(":id", user!.team),
      {
        params: data,
      },
    );
    return res.data;
  },

  GetNotificationDetail: async (id: string) => {
    const { user } = useUserStores.getState();
    const res = await axios.get<GetNotificationDetailResponse>(
      NotificationEndPoints.GetNotificationDetail.replace(
        ":id",
        user!.team,
      ).replace(":notificationId", id),
    );
    return res.data;
  },
};
