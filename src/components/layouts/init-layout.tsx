import { useCallback, useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import logo from "@/assets/Logo-1.svg";
import { requestPermission } from "@/fcm";
import useHandleError from "@/hooks/use-handle-error";
import { setAxiosToken, setAxiosTokenWithoutInterceptor } from "@/lib/axios";
import { AppActions } from "@/services/app/actions";
import { AppStatus, ReferralCodeQuery } from "@/services/app/constants";
import { RouteNames } from "@/services/app/route-names";
import { useAppStore } from "@/services/app/stores";
import { useMembershipStore } from "@/services/membership/stores";
// import { MessageTopicActions } from "@/services/message-topic/actions";
import { TeamActions } from "@/services/team/actions";
import { UserActions } from "@/services/user/actions";
import { disconnectSocket, initSocket } from "@/socket";
import { delay } from "@/utils";
import { readNotification } from "@/utils/read-notifcation";

function InitLayout({ children }: { children: React.ReactNode }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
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
          .then((r) => {
            UserActions.setState({ user: r.payload });
            if (!r.payload.adminRole) {
              useMembershipStore.getState().fetchMembership();
            }
          })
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

      const allowedPaths = [
        "/dashboard",
        "/mes-gloWave",
        "/notifications",
        "/prospects",
        "/shop",
        "/statistiques",
        "/members",
        // "/sponsorship",
        "/mes-clients",
      ];
      const isAllowedPath = allowedPaths.includes(location.pathname);
      const isNotSignIn = location.pathname !== "/sign-in";

      if (isNotSignIn) {
        if (isAllowedPath && accessToken) {
          requestPermission().catch((error) => {
            console.warn("FCM request failed:", error);
          });
        } else {
          if (Notification.permission === "granted") {
            requestPermission().catch((error) => {
              console.warn("FCM request failed:", error);
            });
          }
        }
      }
    };

    init();
    initSocket();

    return () => {
      disconnectSocket();
    };
  }, [location.pathname]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "PUSH_SUBSCRIPTION_CHANGE") {
        // alert(
        //   "Push subscription has changed. You may need to re-subscribe for notifications.",
        // );
        return;
      }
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
    return (
      <div className="h-screen w-screen flex-center">
        <img
          src={logo}
          alt="GloWave Logo"
          className="mb-1 size-20 animate-bounce"
        />
      </div>
    );
  return children;
}

export default InitLayout;
