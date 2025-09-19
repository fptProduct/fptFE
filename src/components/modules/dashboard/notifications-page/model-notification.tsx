import {
  NOTIFICATION_STATUS,
  NotificationItem,
} from "@/services/notification/types";

import CardItem from "./card-item";

const modelCards: NotificationItem[] = [
  {
    title: "Titre exemple notification push",
    description:
      "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    _id: "123",
    glowaves: [
      {
        _id: "123",
        glowaveId: "GW-846964268-N",
        totalFollowers: 20,
      },
    ],
    status: NOTIFICATION_STATUS.MODEL,
    notificationId: "GW-846964268-NM",
    sendAt: "2025-09-17T10:45:00.034Z",
  },
];

interface ModelNotificationProps {
  activeTab?: string;
}
const ModelNotification = ({ activeTab }: ModelNotificationProps) => {
  return (
    <div className="space-y-[18px] pb-12 md:pb-0">
      {modelCards.map((card, index) => (
        <CardItem
          key={index}
          card={card}
          type={NOTIFICATION_STATUS.MODEL}
          tab={activeTab}
        />
      ))}
    </div>
  );
};

export default ModelNotification;
