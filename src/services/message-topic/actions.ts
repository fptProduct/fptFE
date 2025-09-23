import axios, { axiosWithoutInterceptor } from "@/lib/axios";
import { AppActions } from "@/services/app/actions";

import { MesageTopicEndPoints } from "./constants";
import { SubscribeMessageTopicResponse } from "./types";

export const MessageTopicActions = {
  SubscribeMessageTopic: async (fcm: string) => {
    const res = await axios.post<SubscribeMessageTopicResponse>(
      MesageTopicEndPoints.SubscribeMessageTopic,
      {
        fcmToken: fcm,
      },
    );
    return res.data;
  },
  UnSubscribeMessageTopic: async (fcm: string) => {
    // Use axiosWithoutInterceptor to avoid 401 loop when logging out
    // Set token from AppActions to ensure token is available when logging out
    const token = AppActions.getAccessToken() || "";
    axiosWithoutInterceptor.defaults.headers.common["Authorization"] =
      `Bearer ${token}`;

    const res =
      await axiosWithoutInterceptor.post<SubscribeMessageTopicResponse>(
        MesageTopicEndPoints.UnSubscribeMessageTopic,
        {
          fcmToken: fcm,
        },
      );
    return res.data;
  },
};
