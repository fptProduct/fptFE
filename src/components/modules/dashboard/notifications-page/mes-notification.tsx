import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
import { NotificationActions } from "@/services/notification/actions";
import {
  GetNotificationRequest,
  NOTIFICATION_STATUS,
  NotificationItem,
} from "@/services/notification/types";

import CardItem from "./card-item";
import SectionCard from "./section-card";

interface MesNotificationProps {
  activeTab?: string;
  search: string;
}

const MesNotification = ({ activeTab, search }: MesNotificationProps) => {
  const handleError = useHandleError();
  const [notificationsScheduled, setNotificationsScheduled] = useState<
    NotificationItem[]
  >([]);
  const [notificationsDraft, setNotificationsDraft] = useState<
    NotificationItem[]
  >([]);
  const [notificationsSent, setNotificationsSent] = useState<
    NotificationItem[]
  >([]);

  const [isLoadingScheduled, setIsLoadingScheduled] = useState(false);
  const [isLoadingDraft, setIsLoadingDraft] = useState(false);
  const [isLoadingSent, setIsLoadingSent] = useState(false);

  useEffect(() => {
    const fetchNotificationsScheduled = async () => {
      const dataRequest: GetNotificationRequest = {
        q: search,
        status: NOTIFICATION_STATUS.SCHEDULED,
      };
      try {
        setIsLoadingScheduled(true);
        const res = await NotificationActions.GetNotification(dataRequest);
        setNotificationsScheduled(res.payload.data);
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoadingScheduled(false);
      }
    };
    const fetchNotificationsDraft = async () => {
      const dataRequest: GetNotificationRequest = {
        q: search,
        status: NOTIFICATION_STATUS.DRAFT,
      };
      try {
        setIsLoadingDraft(true);
        const res = await NotificationActions.GetNotification(dataRequest);
        setNotificationsDraft(res.payload.data);
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoadingDraft(false);
      }
    };
    const fetchNotificationsSent = async () => {
      const dataRequest: GetNotificationRequest = {
        q: search,
        status: NOTIFICATION_STATUS.SENT,
      };
      try {
        setIsLoadingSent(true);
        const res = await NotificationActions.GetNotification(dataRequest);
        setNotificationsSent(res.payload.data);
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoadingSent(false);
      }
    };

    fetchNotificationsScheduled();
    fetchNotificationsDraft();
    fetchNotificationsSent();
  }, [search]);

  return (
    <div>
      <SectionCard title="Programmée" className="mt-[30px]">
        {isLoadingScheduled && <Loading className="mx-auto" />}
        {notificationsScheduled.length === 0 && (
          <p className="text-center text-sm font-medium text-lavenderGray">
            Aucune notification.
          </p>
        )}
        {notificationsScheduled.map((card) => (
          <CardItem
            key={card._id}
            card={card}
            type={NOTIFICATION_STATUS.SCHEDULED}
            tab={activeTab}
          />
        ))}
      </SectionCard>

      <SectionCard title="Brouillon" className="mt-[30px]">
        {isLoadingDraft && <Loading className="mx-auto" />}
        {notificationsDraft.length === 0 && (
          <p className="text-center text-sm font-medium text-lavenderGray">
            Aucune notification.
          </p>
        )}
        {notificationsDraft.map((card) => (
          <CardItem
            key={card._id}
            card={card}
            type={NOTIFICATION_STATUS.DRAFT}
            tab={activeTab}
          />
        ))}
      </SectionCard>

      <SectionCard title="Historique" className="mt-[30px]">
        {isLoadingSent && <Loading className="mx-auto" />}
        {notificationsSent.length === 0 && (
          <p className="text-center text-sm font-medium text-lavenderGray">
            Aucune notification.
          </p>
        )}
        {notificationsSent.map((card) => (
          <CardItem
            key={card._id}
            card={card}
            type={NOTIFICATION_STATUS.SENT}
          />
        ))}
      </SectionCard>
    </div>
  );
};

export default MesNotification;
