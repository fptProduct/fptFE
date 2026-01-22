import { useCallback, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { requestPermission } from "@/fcm";
import useHandleError from "@/hooks/use-handle-error";
import { setAxiosToken, setAxiosTokenWithoutInterceptor } from "@/lib/axios";
import { AppActions } from "@/services/app/actions";
import { AppStatus, ReferralCodeQuery } from "@/services/app/constants";
import { RouteNames } from "@/services/app/route-names";
import { useAppStore } from "@/services/app/stores";
import { MessageTopicActions } from "@/services/message-topic/actions";
import { TeamActions } from "@/services/team/actions";
import { UserActions } from "@/services/user/actions";
import { disconnectSocket, initSocket } from "@/socket";
import { delay } from "@/utils";
import { isPWAInstalled } from "@/utils/pwaDetection";
import { readNotification } from "@/utils/read-notifcation";

function InitLayout({ children }: { children: React.ReactNode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const handleError = useHandleError();

  const { status } = useAppStore();

  const isInitialized = status === AppStatus.INITIALIZED;

  const processNotification = useCallback(
    async (data: any) => {
      const { glowaveId, type, content, title, body, notificationId } =
        data || {};

      if (!notificationId && !type) return;

      try {
        await UserActions.ReadNotifications(notificationId, glowaveId);
      } catch (error: any) {
        handleError(error);
      }

      if (type) {
        if (type === "SYSTEM_NEWS" || type === "SYSTEM_MARKETING") {
          navigate(RouteNames.DashBoard, {
            state: {
              isOpen: true,
              title,
              body,
              content,
            },
          });
          return;
        }

        readNotification(type, glowaveId, navigate);
      }
    },
    [navigate, handleError],
  );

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

        let fcmToken = null;
        const isStandalone = isPWAInstalled();

        if (isStandalone) {
          if (Notification.permission === "granted") {
            fcmToken = await Promise.race([
              requestPermission(),
              timeoutPromise,
            ]);
          }
        } else {
          fcmToken = await Promise.race([requestPermission(), timeoutPromise]);
        }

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
      }
    };

    init();
    initSocket();

    return () => {
      disconnectSocket();
    };
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      processNotification(event.data);
    };

    navigator.serviceWorker.addEventListener("message", handleMessage);

    return () => {
      navigator.serviceWorker.removeEventListener("message", handleMessage);
    };
  }, [processNotification]);

  useEffect(() => {
    if (!isInitialized) return;

    const notifId = searchParams.get("notif_id");
    const notifType = searchParams.get("notif_type");
    const notifGlowaveId = searchParams.get("notif_glowave_id");
    const notifTitle = searchParams.get("notif_title");
    const notifBody = searchParams.get("notif_body");

    if (notifId || notifType) {
      processNotification({
        notificationId: notifId,
        type: notifType as any,
        glowaveId: notifGlowaveId || undefined,
        title: notifTitle || undefined,
        body: notifBody || undefined,
      });

      const newParams = new URLSearchParams(searchParams);
      newParams.delete("notif_id");
      newParams.delete("notif_type");
      newParams.delete("notif_glowave_id");
      newParams.delete("notif_title");
      newParams.delete("notif_body");
      setSearchParams(newParams, { replace: true });
    }
  }, [searchParams, setSearchParams, processNotification, isInitialized]);

  useEffect(() => {
    const type = searchParams.get("type");
    const t = searchParams.get("t");
    const at = searchParams.get("at");

    if (type !== "new" || !at || !t) return;

    AppActions.setAccessToken(at);
    setAxiosToken(at);
    setAxiosTokenWithoutInterceptor(at);

    UserActions.GetMe()
      .then((r) => UserActions.setState({ user: r.payload }))
      .catch(() => {
        UserActions.setState({ user: null as any });
        AppActions.setAccessToken("");
        setAxiosToken("");
        return null;
      });

    const joinTeam = async () => {
      await TeamActions.JoinTeam(t);
    };

    joinTeam();

    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("type");
    newSearchParams.delete("t");
    newSearchParams.delete("at");

    setSearchParams(newSearchParams, { replace: true });
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const referralCode = searchParams.get(ReferralCodeQuery);
    if (referralCode) AppActions.setLSReferralCode(referralCode);
  }, [searchParams]);

  if (!isInitialized)
    return <div className="h-screen w-screen flex-center">...Loading</div>;
  return children;
}

export default InitLayout;
