import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { requestPermission } from "@/fcm";
// import useHandleError from "@/hooks/use-handle-error";
import { setAxiosToken, setAxiosTokenWithoutInterceptor } from "@/lib/axios";
import { AppActions } from "@/services/app/actions";
import { AppStatus, ReferralCodeQuery } from "@/services/app/constants";
import { RouteNames } from "@/services/app/route-names";
import { useAppStore } from "@/services/app/stores";
import { MessageTopicActions } from "@/services/message-topic/actions";
import { UserActions } from "@/services/user/actions";
import { disconnectSocket, initSocket } from "@/socket";
import { delay } from "@/utils";

function InitLayout({ children }: { children: React.ReactNode }) {
  const [searchParams] = useSearchParams();
  // const handleError = useHandleError();
  const navigate = useNavigate();

  const { status } = useAppStore();

  const isInitialized = status === AppStatus.INITIALIZED;

  useEffect(() => {
    const init = async () => {
      const accessToken = AppActions.getAccessToken();

      await delay(1000);

      if (accessToken) {
        setAxiosToken(accessToken);
        setAxiosTokenWithoutInterceptor(accessToken);

        UserActions.GetMe()
          .then((r) => UserActions.setState({ user: r.payload }))
          .catch(() => {
            UserActions.setState({ user: null as any });
            AppActions.setAccessToken("");
            setAxiosToken("");
            return null;
          })
          .finally(() =>
            AppActions.setState({ status: AppStatus.INITIALIZED }),
          );
      } else {
        AppActions.setState({ status: AppStatus.INITIALIZED });
      }

      try {
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("FCM timeout")), 10000),
        );

        const fcmToken = await Promise.race([
          requestPermission(),
          timeoutPromise,
        ]);

        if (fcmToken) {
          AppActions.setFcmToken(fcmToken);
          if (accessToken) {
            try {
              await MessageTopicActions.SubscribeMessageTopic(fcmToken);
              // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (error) {
              // console.warn("FCM subscription failed:", error);
            }
          }
        }
      } catch (error) {
        console.warn("FCM request failed:", error);
        // toast.error(
        //   "Les notifications ne peuvent pas être activées pour le moment. Veuillez actualiser la page et réessayer",
        // );
      }
    };

    init();
    initSocket();

    const handleMessage = (event: MessageEvent) => {
      const { glowaveId, type } = event.data || {};

      if (glowaveId && type) {
        switch (type) {
          case "GLOWAVE_NEWS": {
            navigate(RouteNames.Info.replace(":id", glowaveId as string));
            break;
          }
          case "SYSTEM_NEWS": {
            navigate(RouteNames.Info.replace(":id", glowaveId as string));
            break;
          }
          case "NEW_EXCHANGE": {
            navigate(
              `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
            );
            break;
          }
          case "NEW_FOLLOWER": {
            navigate(
              `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
            );
            break;
          }
          case "REFERAL_REWARD": {
            navigate(
              `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
            );
            break;
          }
          default:
            navigate(RouteNames.DashBoard);
            break;
        }
      }
    };

    navigator.serviceWorker.addEventListener("message", handleMessage);

    return () => {
      navigator.serviceWorker.removeEventListener("message", handleMessage);
      disconnectSocket();
    };
  }, []);

  useEffect(() => {
    const referralCode = searchParams.get(ReferralCodeQuery);
    if (referralCode) AppActions.setLSReferralCode(referralCode);
  }, []);

  if (!isInitialized)
    return <div className="h-screen w-screen flex-center">...Loading</div>;
  return children;
}

export default InitLayout;
