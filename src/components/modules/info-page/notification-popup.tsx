import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { AnimatePresence, motion } from "framer-motion";

import CloseButton from "@/components/common/close-button";
import { Spinner } from "@/components/common/loading";

import useClickOutside from "@/hooks/use-click-outside";
import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { UserActions } from "@/services/user/actions";
import { GetNotificationRequest } from "@/services/user/types";
import { timeAgo } from "@/utils/format-date-time";

export type NotificationItemFormat = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
};

interface NotificationPopupProps {
  id: string;
  onClose: () => void;
}

// Mock notification data matching the image
const notificationsData: NotificationItemFormat[] = [
  {
    id: "1",
    title: "Titre notification 1",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
    timestamp: "il y a 10 minutes",
    isRead: false,
  },
  {
    id: "2",
    title: "Titre notification 2",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
    timestamp: "il y a 1 heure",
    isRead: true,
  },
  {
    id: "3",
    title: "Titre notification 3",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
    timestamp: "il y a 2 heures",
    isRead: false,
  },
];

const PAGE_SIZE = 5;

const NotificationPopup = ({ id, onClose }: NotificationPopupProps) => {
  const handleError = useHandleError();
  const navigate = useNavigate();
  const notificationRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const hasInitializedRef = useRef(false);

  const [visibleStates, setVisibleStates] = useState<{
    [key: string]: boolean;
  }>({});
  const [notifications, setNotifications] = useState<NotificationItemFormat[]>(
    [],
  );
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isReady, setIsReady] = useState(false);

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

  useEffect(() => {
    const fetchGetNotification = async () => {
      const dataRequest: GetNotificationRequest = {
        page: page,
        limit: PAGE_SIZE,
        glowave: id,
      };

      try {
        const res = await UserActions.GetNotifications(dataRequest);

        if (res.payload.data.length < PAGE_SIZE) {
          setHasMore(false);
        }

        setNotifications((prev) => [
          ...prev,
          ...res.payload.data.map((item) => ({
            id: item._id,
            title: item.notification.title,
            description: item.notification.description,
            timestamp: item.notification.sendAt,
            isRead: item.isRead,
          })),
        ]);
        setIsReady(true);
      } catch (error: any) {
        handleError(error);
      }
    };

    if (id) {
      fetchGetNotification();
    } else {
      setNotifications(notificationsData);
    }
  }, [page]);

  useEffect(() => {
    if (!loaderRef.current) return;

    const observer = new IntersectionObserver((entries) => {
      if (!hasInitializedRef.current) {
        hasInitializedRef.current = true;
        return;
      }
      if (entries[0].isIntersecting && hasMore) {
        setPage((prev) => prev + 1);
      }
    });

    observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [hasMore, isReady]);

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
        className="max-h-[420px] flex-1 overflow-y-auto px-3 scrollbar-hide"
      >
        <div className="flex flex-col gap-3 pb-3">
          {notifications.map((notification, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center justify-between">
                <h3 className="flex-1 text-sm font-medium text-white">
                  {notification.title}
                </h3>
                <button
                  onClick={() => handleToggle(notification.id)}
                  className="flex-shrink-0 rounded-full p-2 text-white/30"
                >
                  <img
                    src={
                      visibleStates[notification.id]
                        ? "/assets/hide-eye-icon.svg#id"
                        : "/assets/eye-icon.svg#id"
                    }
                  />
                </button>
              </div>
              <AnimatePresence>
                {!visibleStates[notification.id] && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{
                      duration: 0.3,
                    }}
                  >
                    <p className="text-sm text-white/30">
                      {notification.description}
                    </p>
                    <p className="text-[10px] font-medium text-white/30">
                      {timeAgo(notification.timestamp)}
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
