import axios from "@/lib/axios";

import { useUserStores } from "../user/stores";

import { NotificationEndPoints } from "./constants";
import { CreateNotificationRequest, CreateNotificationResponse } from "./types";

export const NotificationActions = {
  CreateNotification: async (data: CreateNotificationRequest) => {
    const { user } = useUserStores.getState();
    const res = await axios.post<CreateNotificationResponse>(
      NotificationEndPoints.CreateNotification.replace(":id", user!.team),
      data,
    );
    return res.data;
  },
};
