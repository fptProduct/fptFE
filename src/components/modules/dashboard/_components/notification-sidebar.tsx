import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";

import CloseButton from "@/components/common/close-button";
import { Spinner } from "@/components/common/loading";
import {
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { UserActions } from "@/services/user/actions";
import {
  GetNotificationRequest,
  NotificationItem,
  SendType,
} from "@/services/user/types";
import { timeAgo } from "@/utils/format-date-time";

interface NotificationSidebarProps {
  onClose?: () => void;
}

const PAGE_SIZE = 20;

const NotificationSidebar = ({ onClose }: NotificationSidebarProps) => {
  const handleError = useHandleError();
  const navigate = useNavigate();

  const loaderRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isPagingRef = useRef(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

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
  };

  useEffect(() => {
    const fetchGetAllNotification = async () => {
      const dataRequest: GetNotificationRequest = {
        page: page,
        limit: PAGE_SIZE,
        glowave: undefined,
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

    fetchGetAllNotification();
  }, [page]);

  useEffect(() => {
    if (!isReady) return;
    const el = containerRef.current;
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
    <DropdownMenuContent
      side="bottom"
      align="end"
      sideOffset={10}
      alignOffset={-350}
      className="border-color background-calendar left-10 w-[370px] rounded-xl p-0 backdrop-blur-[60px] backdrop-filter"
    >
      <DropdownMenuLabel className="p-0">
        <div className="mx-[10px] mb-3 mt-[10px] flex items-center justify-between">
          <p className="text-sm font-medium text-lavenderGray">Notification</p>
          <CloseButton className="card-social" onClose={onClose} />
        </div>
      </DropdownMenuLabel>

      <DropdownMenuSeparator className="border-color h-[1px]" />

      <DropdownMenuGroup className="w-full">
        <div
          className="max-h-[345px] w-full overflow-y-auto"
          ref={containerRef}
        >
          {isLoading && (
            <div className="flex justify-center py-3">
              <Spinner className="text-white" />
            </div>
          )}
          {notifications.length === 0 && !isLoading && (
            <p className="px-3 py-2 text-sm font-medium text-white">
              Aucune notification.
            </p>
          )}
          {notifications.map((item, index) => (
            <DropdownMenuItem
              className="flex w-full cursor-pointer hover:bg-lavenderGray/10"
              key={index}
              onClick={() => {
                onReadNotification(
                  item.isRead,
                  item._id,
                  item.notification.sendType,
                  item.sendData?.glowave,
                );
              }}
            >
              <div className="flex flex-1 flex-col">
                <h4 className="break-words text-sm font-medium text-white">
                  {item.notification.title}
                </h4>
                <p className="w-full break-words text-sm text-lavenderGray">
                  {item.notification.description}
                </p>
                <span className="text-[10px] text-white/30">
                  {timeAgo(item.createdAt)}
                </span>
              </div>
              {!item.isRead && (
                <div className="size-[10px] rounded-full bg-blueViolet"></div>
              )}
            </DropdownMenuItem>
          ))}
          {hasMore && isReady && (
            <div ref={loaderRef} className="flex justify-center py-3">
              <Spinner className="text-white" />
            </div>
          )}
        </div>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  );
};

export default NotificationSidebar;
