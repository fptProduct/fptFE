import { requestPermission } from "@/fcm";
import { setAxiosToken } from "@/lib/axios";

import { MessageTopicActions } from "../message-topic/actions";
import { UserActions } from "../user/actions";

export const Logout = async () => {
  const fcmToken = await requestPermission();

  if (fcmToken) {
    try {
      await MessageTopicActions.UnSubscribeMessageTopic(fcmToken);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      // console.log(error);
    }
  }

  setAxiosToken("");
  UserActions.Logout();
};
