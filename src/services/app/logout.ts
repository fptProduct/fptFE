// import { requestPermission } from "@/fcm";
import { setAxiosToken, setAxiosTokenWithoutInterceptor } from "@/lib/axios";

import { useMembershipStore } from "../membership/stores";
import { MessageTopicActions } from "../message-topic/actions";
import { UserActions } from "../user/actions";

import { AppActions } from "./actions";

export const Logout = async () => {
  UserActions.Logout();

  const fcmToken = AppActions.getFcmToken();

  if (fcmToken) {
    try {
      await MessageTopicActions.UnSubscribeMessageTopic(fcmToken);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      // console.log(error);
    }
  }
  setAxiosToken("");
  setAxiosTokenWithoutInterceptor("");
  useMembershipStore.setState({ stripePriceId: null });
};
