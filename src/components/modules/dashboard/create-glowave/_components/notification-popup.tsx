import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import CloseButton from "@/components/common/close-button";

interface NotificationPopupProps {
  onClose: () => void;
}

interface NotificationItem {
  id: string;
  title: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

const NotificationPopup = ({ onClose }: NotificationPopupProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visibleStates, setVisibleStates] = useState<{
    [key: string]: boolean;
  }>({});

  // Mock notification data matching the image
  const notifications: NotificationItem[] = [
    {
      id: "1",
      title: "Titre notification 1",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
      timestamp: "il y a 10 minutes",
      isRead: false,
    },
    {
      id: "2",
      title: "Titre notification 2",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
      timestamp: "il y a 1 heure",
      isRead: true,
    },
    {
      id: "3",
      title: "Titre notification 3",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec efficitur sollicitudin dui nec mollis. Etiam convallis ornare turpis, vel consequat lacus gravida a. Etiam elementum rutrum erat. Suspendisse euismod lacus eget hendrerit commodo.",
      timestamp: "il y a 2 heures",
      isRead: false,
    },
  ];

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
    <div className="absolute inset-0 z-20 flex items-center justify-center">
      {/* <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      /> */}

      {/* Popup Content */}
      <div
        className="popup-iphone mx-auto flex h-[80vh] w-full max-w-sm flex-col rounded-2xl shadow-xl backdrop-blur-3xl sm:max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-3">
          <p className="text-base font-medium text-white">Notifications</p>
          <CloseButton onClose={onClose} />
        </div>

        {/* Scrollable Notification Items */}
        <div
          ref={scrollRef}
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
                        {notification.content}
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
            onClick={handleDisableNotifications}
            className="text-sm font-medium text-white/30 underline"
          >
            Désactiver les notifications
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPopup;
