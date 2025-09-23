import { requestPermission } from "@/fcm";
import { setAxiosToken } from "@/lib/axios";

import { MessageTopicActions } from "../message-topic/actions";
import { UserActions } from "../user/actions";

export const Logout = async () => {
  const fcmToken = await requestPermission();

  if (fcmToken) {
    await MessageTopicActions.UnSubscribeMessageTopic(fcmToken);
  }

  setAxiosToken("");
  UserActions.Logout();
};
