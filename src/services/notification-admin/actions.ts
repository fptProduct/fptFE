import axios from "@/lib/axios";

import { NotificationAdminEndPoints } from "./constants";
import {
  GetNotificationAdminRequest,
  GetNotificationAdminResponse,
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
};
