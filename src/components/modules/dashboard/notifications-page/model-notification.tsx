import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";
import Pagination from "@/components/common/pagination";

import useHandleError from "@/hooks/use-handle-error";
import { NotificationActions } from "@/services/notification/actions";
import {
  GetNotificationTemplateRequest,
  NOTIFICATION_STATUS,
  NotificationTemplateItem,
} from "@/services/notification/types";

import CardItem from "./card-item";

interface ModelNotificationProps {
  activeTab?: string;
  search: string;
}

const LIMIT = 6;
const ModelNotification = ({ activeTab, search }: ModelNotificationProps) => {
  const handleError = useHandleError();
  const [notificationTemplate, setNotificationTemplate] = useState<{
    data: NotificationTemplateItem[];
    page: number;
    totalPages: number;
  }>({
    data: [],
    page: 1,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchNotificationTemplate = async () => {
      const dataRequest: GetNotificationTemplateRequest = {
        q: search,
        limit: LIMIT,
        page: notificationTemplate.page,
      };
      try {
        setIsLoading(true);
        const res =
          await NotificationActions.GetNotificationTemplate(dataRequest);
        setNotificationTemplate((prev) => ({
          ...prev,
          data: res.payload.data,
          totalPages: Math.ceil(res.payload.total / LIMIT),
        }));
      } catch (error) {
        handleError(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNotificationTemplate();
  }, [search, notificationTemplate.page]);

  useEffect(() => {
    setNotificationTemplate((prev) => ({
      ...prev,
      page: 1,
    }));
  }, [search]);

  return (
    <div className="space-y-[18px] pb-12 md:pb-0">
      {isLoading && <Loading className="mx-auto" />}
      {notificationTemplate.data.length === 0 && (
        <p className="text-center text-sm font-medium text-lavenderGray">
          Aucun modèle de notification.
        </p>
      )}
      {notificationTemplate.data.map((cardTemplate, index) => (
        <CardItem
          key={index}
          cardTemplate={cardTemplate}
          type={NOTIFICATION_STATUS.MODEL}
          tab={activeTab}
        />
      ))}
      {notificationTemplate.totalPages > 0 && (
        <div className="mt-3 flex justify-center">
          <Pagination
            currentPage={notificationTemplate.page}
            totalPages={notificationTemplate.totalPages}
            onPageChange={(p) =>
              setNotificationTemplate((prev) => ({ ...prev, page: p }))
            }
          />
        </div>
      )}
    </div>
  );
};

export default ModelNotification;
