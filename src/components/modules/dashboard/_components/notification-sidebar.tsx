import { useEffect, useState } from "react";

import CloseButton from "@/components/common/close-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Notification from "@/assets/Notfication.svg";
import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { timeAgo } from "@/utils/format-date-time";

import { NotificationItemFormat } from "../create-glowave/_components/notification-popup";

const NotificationSidebar = () => {
  const handleError = useHandleError();
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItemFormat[]>(
    [],
  );

  useEffect(() => {
    const fetchGetAllNotification = async () => {
      try {
        const res = await UserActions.GetNotifications();
        setNotifications(
          res.payload.data.map((item) => ({
            id: item._id,
            title: item.notification.title,
            description: item.notification.description,
            timestamp: item.notification.sendAt,
            isRead: item.isRead,
          })),
        );
      } catch (error: any) {
        handleError(error);
      }
    };

    fetchGetAllNotification();
  }, []);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
      <DropdownMenuTrigger asChild className="focus:outline-none focus:ring-0">
        <button>
          <img src={Notification} alt="notification" className="size-[18px]" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side="bottom"
        align="end"
        sideOffset={10}
        alignOffset={-350}
        className="border-color background-calendar left-10 w-[370px] rounded-xl p-0 backdrop-blur-[60px] backdrop-filter"
      >
        <DropdownMenuLabel className="p-0">
          <div className="mx-[10px] mb-3 mt-[10px] flex items-center justify-between">
            <p className="text-sm font-medium text-lavenderGray">
              Notification
            </p>
            <CloseButton
              className="card-social"
              onClose={() => setOpen(false)}
            />
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="border-color h-[1px]" />
        <DropdownMenuGroup className="h-[185px] overflow-y-auto">
          {notifications.map((item) => (
            <DropdownMenuItem className="hover:bg-lavenderGray/10">
              <div className="flex flex-col">
                <h4 className="text-sm font-medium text-white">{item.title}</h4>
                <p className="text-sm text-lavenderGray">{item.description}</p>
                <span className="text-[10px] text-white/30">
                  {timeAgo(item.timestamp)}
                </span>
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default NotificationSidebar;
