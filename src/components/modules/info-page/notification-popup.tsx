import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { AnimatePresence, motion } from "framer-motion";

import CloseButton from "@/components/common/close-button";
import { Spinner } from "@/components/common/loading";

import useClickOutside from "@/hooks/use-click-outside";
import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { UserActions } from "@/services/user/actions";
import {
  GetNotificationRequest,
  NotificationItem,
  SendType,
} from "@/services/user/types";
import { timeAgo } from "@/utils/format-date-time";

interface NotificationPopupProps {
  id: string;
  onClose: () => void;
}

const PAGE_SIZE = 20;

const NotificationPopup = ({ id, onClose }: NotificationPopupProps) => {
  const handleError = useHandleError();
  const navigate = useNavigate();
  const notificationRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const isPagingRef = useRef(false);

  const [visibleStates, setVisibleStates] = useState<{
    [key: string]: boolean;
  }>({});
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useClickOutside(notificationRef, onClose);

  const handleDisableNotifications = () => {
    navigate(RouteNames.ManageNotifications);
  };

  const handleToggle = (notificationId: string) => {
    setVisibleStates((prev) => ({
      ...prev,
      [notificationId]: !prev[notificationId],
    }));
  };

  const onReadNotification = async (
    isRead: boolean,
    notificationId: string,
    type: SendType,
    glowaveId?: string,
  ) => {
    switch (type) {
      case "GLOWAVE_NEWS":
        navigate(RouteNames.Info.replace(":id", glowaveId as string));
        break;
      case "SYSTEM_NEWS":
        navigate(RouteNames.DashBoard);
        break;
      case "NEW_EXCHANGE":
        navigate(
          `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
        );
        break;
      case "NEW_FOLLOWER":
        navigate(
          `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
        );
        break;
      case "REFERAL_REWARD":
        navigate(RouteNames.DashBoard);
        break;
      default:
        navigate(RouteNames.DashBoard);
        break;
    }

    if (!isRead) {
      try {
        await UserActions.ReadNotifications(notificationId);
      } catch (error: any) {
        handleError(error);
      }
    }

    onClose();
  };

  useEffect(() => {
    const fetchGetNotification = async () => {
      const dataRequest: GetNotificationRequest = {
        page: page,
        limit: PAGE_SIZE,
        glowave: id,
      };

      try {
        setIsLoading(true);
        const res = await UserActions.GetNotifications(dataRequest);

        if (res.payload.data.length < PAGE_SIZE) {
          setHasMore(false);
        }

        setNotifications((prev) => [...prev, ...res.payload.data]);
        setIsReady(true);
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsLoading(false);
        isPagingRef.current = false;
      }
    };

    fetchGetNotification();
  }, [page]);

  useEffect(() => {
    if (!isReady) return;
    const el = notificationRef.current;
    if (!el) return;

    const handleScroll = () => {
      if (isLoading || !hasMore || isPagingRef.current) return;
      const nearBottom =
        el.scrollTop + el.clientHeight >= el.scrollHeight - 100;
      if (nearBottom) {
        isPagingRef.current = true;
        setPage((prev) => prev + 1);
      }
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    return () => el.removeEventListener("scroll", handleScroll);
  }, [isReady, isLoading, hasMore]);

  return (
    <div className="background-calendar filter-blur flex h-full w-full max-w-sm flex-col rounded-2xl sm:max-w-md">
      {/* Header */}
      <div
        className="flex items-center justify-between p-3"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <p className="text-base font-medium text-white">Notifications</p>
        <CloseButton
          onClose={onClose}
          className="rounded-full bg-[#FFFFFF1F]"
          classNameContent="text-white"
        />
      </div>

      {/* Scrollable Notification Items */}
      <div
        ref={notificationRef}
        className="max-h-[420px] flex-1 overflow-y-auto scrollbar-hide"
      >
        <div className="flex flex-col gap-3 pb-3">
          {isLoading && (
            <div className="flex justify-center py-3">
              <Spinner className="text-white/30" />
            </div>
          )}
          {notifications.length === 0 && !isLoading && (
            <p className="py-2 text-sm font-medium text-white">
              Aucune notification.
            </p>
          )}
          {notifications.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex cursor-pointer flex-col px-3 transition-all duration-200 hover:bg-[#FFFFFF26]"
              onClick={() =>
                onReadNotification(
                  item.isRead,
                  item._id,
                  item.notification.sendType,
                  item.sendData?.glowave,
                )
              }
            >
              <div className="flex items-center justify-between">
                <h3 className="flex-1 text-sm font-medium text-white">
                  {item.notification.title}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggle(item._id);
                  }}
                  className="flex-shrink-0 rounded-full text-white/30"
                >
                  <img
                    src={
                      visibleStates[item._id]
                        ? "/assets/hide-eye-icon.svg#id"
                        : "/assets/eye-icon.svg#id"
                    }
                  />
                </button>
              </div>
              <AnimatePresence>
                {!visibleStates[item._id] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <div className="flex items-center">
                      <p className="mt-1 flex-1 text-sm text-white/30">
                        {item.notification.description}
                      </p>

                      {!item.isRead && (
                        <div className="flex w-[18px] justify-center">
                          <div className="size-[10px] rounded-full bg-blueViolet"></div>
                        </div>
                      )}
                    </div>
                    <p className="mt-[6px] text-[10px] font-medium text-white/30">
                      {timeAgo(item.createdAt)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
        {hasMore && isReady && (
          <div ref={loaderRef} className="flex justify-center py-3">
            <Spinner className="text-white/30" />
          </div>
        )}
      </div>

      {/* Fixed Footer */}
      <div className="border-t border-white/10 p-3">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDisableNotifications();
          }}
          onMouseDown={(e) => e.stopPropagation()}
          className="text-sm font-medium text-white/30 underline"
        >
          Désactiver les notifications
        </button>
      </div>
    </div>
  );
};

export default NotificationPopup;
