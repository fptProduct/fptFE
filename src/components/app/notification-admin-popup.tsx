import CloseButton from "@/components/common/close-button";

import { cn } from "@/lib/utils";

import "@/components/modules/dashboard/notification-push-page/tiptap-text-editor.css";

interface NotificationAdminPopupProps {
  isOpen: boolean;
  title: string;
  description: string;
  content: string | React.ReactNode;
  onClose: () => void;
  className?: string;
}

const NotificationAdminPopup = ({
  isOpen,
  title,
  description,
  content,
  onClose,
  className,
}: NotificationAdminPopupProps) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 sm:px-0"
      onClick={onClose}
    >
      <div
        className={cn(
          "card-border-7 background-calendar filter-blur relative flex max-h-[550px] w-full max-w-[600px] flex-col overflow-hidden rounded-xl",
          className,
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-shrink-0 items-center justify-between px-6 py-3">
          <h2 className="flex-1 text-base font-semibold text-white sm:text-lg">
            {title}
          </h2>
          <CloseButton onClose={onClose} className="ml-4" />
        </div>

        <div className="border-color h-[1px] border-t"></div>

        <div className="min-h-0 flex-1 overflow-y-auto pb-6 pl-6 pr-6 text-sm text-white">
          <p className="mt-4 break-words text-sm font-medium text-lavenderGray">
            {description}
          </p>
          <div
            className="ProseMirror tiptap mt-4"
            dangerouslySetInnerHTML={{ __html: content as string }}
          />
        </div>
      </div>
    </div>
  );
};

export default NotificationAdminPopup;
