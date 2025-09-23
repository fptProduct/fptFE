import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";

export type NotificationItemFormat = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
};

interface NotificationPopupProps {
  notifications: NotificationItemFormat[];
  onClose: () => void;
}

const NotificationPopup = ({
  onClose,
  notifications,
}: NotificationPopupProps) => {
  const notificationRef = useRef<HTMLDivElement>(null);
  const [visibleStates, setVisibleStates] = useState<{
    [key: string]: boolean;
  }>({});

  useClickOutside(notificationRef, onClose);

  const handleDisableNotifications = () => {
    // Handle disable notifications action
    console.log("Disable notifications");
  };

  const handleToggle = (notificationId: string) => {
    setVisibleStates((prev) => ({
      ...prev,
      [notificationId]: !prev[notificationId],
    }));
  };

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
        className="flex-1 overflow-y-auto px-3 scrollbar-hide"
      >
        <div className="flex flex-col gap-3 pb-3">
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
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
                      {notification.timestamp}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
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
