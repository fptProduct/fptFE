import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";

import useHandleError from "@/hooks/use-handle-error";
import { useMembershipStore } from "@/services/membership/stores";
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

const LIMIT = 6;

const MesNotification = ({ activeTab, search }: MesNotificationProps) => {
  const handleError = useHandleError();
  const { tier } = useMembershipStore();

  // Notification states pagination
  const [NotificationsScheduled, setNotificationsScheduled] = useState<{
    data: NotificationItem[];
    page: number;
    totalPages: number;
  }>({ data: [], page: 1, totalPages: 0 });

  const [NotificationsDraft, setNotificationsDraft] = useState<{
    data: NotificationItem[];
    page: number;
    totalPages: number;
  }>({ data: [], page: 1, totalPages: 0 });

  const [NotificationsSent, setNotificationsSent] = useState<{
    data: NotificationItem[];
    page: number;
    totalPages: number;
  }>({ data: [], page: 1, totalPages: 0 });

  const [isLoadingScheduled, setIsLoadingScheduled] = useState(false);
  const [isLoadingDraft, setIsLoadingDraft] = useState(false);
  const [isLoadingSent, setIsLoadingSent] = useState(false);

  useEffect(() => {
    const fetchNotificationsScheduled = async () => {
      const dataRequest: GetNotificationRequest = {
        q: search,
        status: NOTIFICATION_STATUS.SCHEDULED,
        limit: LIMIT,
        page: NotificationsScheduled.page,
      };
      try {
        setIsLoadingScheduled(true);
        const res = await NotificationActions.GetNotification(dataRequest);
        setNotificationsScheduled((prev) => ({
          ...prev,
          data: res.payload.data,
          totalPages: Math.ceil(res.payload.total / LIMIT),
        }));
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
        limit: LIMIT,
        page: NotificationsDraft.page,
      };
      try {
        setIsLoadingDraft(true);
        const res = await NotificationActions.GetNotification(dataRequest);
        setNotificationsDraft((prev) => ({
          ...prev,
          data: res.payload.data,
          totalPages: Math.ceil(res.payload.total / LIMIT),
        }));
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
        limit: LIMIT,
        page: NotificationsSent.page,
      };
      try {
        setIsLoadingSent(true);
        const res = await NotificationActions.GetNotification(dataRequest);
        setNotificationsSent((prev) => ({
          ...prev,
          data: res.payload.data,
          totalPages: Math.ceil(res.payload.total / LIMIT),
        }));
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoadingSent(false);
      }
    };
    if (tier === "FREE" || tier === null) return;
    fetchNotificationsScheduled();
    fetchNotificationsDraft();
    fetchNotificationsSent();
  }, [
    search,
    NotificationsScheduled.page,
    NotificationsDraft.page,
    NotificationsSent.page,
    tier,
  ]);

  useEffect(() => {
    setNotificationsScheduled((prev) => ({ ...prev, page: 1 }));
    setNotificationsDraft((prev) => ({ ...prev, page: 1 }));
    setNotificationsSent((prev) => ({ ...prev, page: 1 }));
  }, [search]);

  return (
    <>
      {tier === "FREE" ? (
        <p className="text-center text-sm font-medium text-lavenderGray">
          Votre forfait Free ne permet pas de consulter la liste des
          notifications. Veuillez mettre à niveau votre forfait pour pouvoir
          utiliser cette fonctionnalité.
        </p>
      ) : (
        <div>
          <SectionCard title="Programmée" className="mt-[30px]">
            {isLoadingScheduled && <Loading className="mx-auto" />}
            {NotificationsScheduled.data.length === 0 &&
              !isLoadingScheduled && (
                <p className="text-center text-sm font-medium text-lavenderGray">
                  Aucune notification.
                </p>
              )}
            {NotificationsScheduled.data.map((card) => (
              <CardItem
                key={card._id}
                card={card}
                type={NOTIFICATION_STATUS.SCHEDULED}
                tab={activeTab}
              />
            ))}
            {NotificationsScheduled.totalPages > 0 && (
              <div className="mt-3 flex justify-center">
                <Pagination
                  currentPage={NotificationsScheduled.page}
                  totalPages={NotificationsScheduled.totalPages}
                  onPageChange={(p) =>
                    setNotificationsScheduled((prev) => ({ ...prev, page: p }))
                  }
                />
              </div>
            )}
          </SectionCard>

          <SectionCard title="Brouillon" className="mt-[30px]">
            {isLoadingDraft && <Loading className="mx-auto" />}
            {NotificationsDraft.data.length === 0 && !isLoadingDraft && (
              <p className="text-center text-sm font-medium text-lavenderGray">
                Aucune notification.
              </p>
            )}
            {NotificationsDraft.data.map((card) => (
              <CardItem
                key={card._id}
                card={card}
                type={NOTIFICATION_STATUS.DRAFT}
                tab={activeTab}
              />
            ))}
            {NotificationsDraft.totalPages > 0 && (
              <div className="mt-3 flex justify-center">
                <Pagination
                  currentPage={NotificationsDraft.page}
                  totalPages={NotificationsDraft.totalPages}
                  onPageChange={(p) =>
                    setNotificationsDraft((prev) => ({ ...prev, page: p }))
                  }
                />
              </div>
            )}
          </SectionCard>

          <SectionCard title="Historique" className="mt-[30px]">
            {isLoadingSent && <Loading className="mx-auto" />}
            {NotificationsSent.data.length === 0 && !isLoadingSent && (
              <p className="text-center text-sm font-medium text-lavenderGray">
                Aucune notification.
              </p>
            )}
            {NotificationsSent.data.map((card) => (
              <CardItem
                key={card._id}
                card={card}
                type={NOTIFICATION_STATUS.SENT}
              />
            ))}
            {NotificationsSent.totalPages > 0 && (
              <div className="mt-3 flex justify-center">
                <Pagination
                  currentPage={NotificationsSent.page}
                  totalPages={NotificationsSent.totalPages}
                  onPageChange={(p) =>
                    setNotificationsSent((prev) => ({ ...prev, page: p }))
                  }
                />
              </div>
            )}
          </SectionCard>
        </div>
      )}
    </>
  );
};

export default MesNotification;
