import { useState } from "react";
import { createPortal } from "react-dom";

import AppIcon from "@/components/app/app-icon";
import DeleteCard from "@/components/common/delete-card";

import LockIcon from "@/assets/lock-red.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import { cn } from "@/lib/utils";
import SvgIcon from "@/services/app/svg-icons";

import { type WidgetItem } from "./types";

interface SavedWidgetCardProps {
  widget: WidgetItem;
  onDelete?: () => void;
  onEdit?: (widget: WidgetItem) => void;
  disabled?: boolean;
  onToggleDeletePopup?: (open: boolean) => void;
  onToggleLock?: (widget: WidgetItem) => void;
  isModel?: boolean;
}

const SavedWidgetCard = ({
  widget,
  onDelete,
  onEdit,
  disabled = false,
  onToggleDeletePopup,
  onToggleLock,
  isModel,
}: SavedWidgetCardProps) => {
  const [showDeletePopup, setShowDeletePopup] = useState(false);

  const handleDelete = () => {
    onDelete?.();
    setShowDeletePopup(false);
  };

  return (
    <>
      <div
        className={cn(
          "card-border-2 background-card-2 relative z-10 flex items-center justify-between rounded-xl border p-3",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
        )}
      >
        {/* Left side - Drag handle and content */}
        <div className="flex items-center gap-3">
          {/* Drag handle */}
          <AppIcon
            src="/assets/drag-drop-icon.svg#id"
            width={18}
            height={66}
            className={disabled ? "opacity-50" : ""}
          />

          {/* icon */}
          <div className="w-11 text-lavenderGray">
            <SvgIcon
              alt={widget.name}
              url={widget.image}
              width="30"
              height="30"
            />
          </div>

          {/* Text content */}
          <div className="flex flex-col gap-1">
            <div
              className={cn(
                "flex w-max items-center gap-2",
                disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
              )}
              onMouseDown={(e) => {
                e.stopPropagation();
                if (!disabled) onEdit?.(widget);
              }}
              onPointerDown={(e) => {
                e.stopPropagation();
              }}
            >
              <span className="line-clamp-1 max-w-[100px] break-all text-sm font-medium text-white">
                {widget.name}
              </span>
              <AppIcon
                src="/assets/pencil-icon.svg#id"
                width={16}
                height={16}
              />
            </div>
            <div
              className={cn(
                "flex items-center gap-2",
                disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
              )}
              onMouseDown={(e) => {
                e.stopPropagation();
                if (!disabled) onEdit?.(widget);
              }}
              onPointerDown={(e) => {
                e.stopPropagation();
              }}
            >
              <span className="line-clamp-1 max-w-[160px] break-all text-sm font-medium text-lavenderGray">
                {widget.url}
              </span>
              <AppIcon
                src="/assets/pencil-icon-purple.svg#id"
                width={16}
                height={16}
                className="text-lavenderGray"
              />
            </div>
            {widget.totalViews !== undefined && widget.isShowTotalViews && (
              <div className="flex items-center gap-2 sm:hidden">
                <AppIcon
                  src="/assets/chart-icon.svg#id"
                  width={16}
                  height={15}
                />
                <span className="text-sm font-medium text-lavenderGray">
                  {widget.totalViews} clicks
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right side - Stats and actions */}
        <div className="flex items-start gap-2">
          {/* Stats */}
          {widget.totalViews !== undefined && widget.isShowTotalViews && (
            <div className="hidden items-center gap-2 sm:flex">
              <AppIcon src="/assets/chart-icon.svg#id" width={16} height={15} />
              <span className="text-sm font-medium text-lavenderGray">
                {widget.totalViews} click{widget.totalViews > 1 ? "s" : ""}
              </span>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col gap-2">
            {(isModel || (!isModel && widget.isLocked)) && (
              <button
                type="button"
                disabled={disabled}
                className={cn(
                  "size-6 rounded-sm p-[5px] transition-colors",
                  disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                  widget.isLocked ? "bg-LockRed" : "card-social",
                )}
                onPointerDown={(e) => {
                  e.stopPropagation();
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  if (!disabled) {
                    onToggleLock?.(widget);
                  }
                }}
              >
                <img
                  src={widget.isLocked ? LockIcon : UnlockIcon}
                  alt={widget.isLocked ? "lock" : "unlock"}
                  className="size-full"
                />
              </button>
            )}

            <button
              type="button"
              disabled={disabled}
              onMouseDown={(e) => {
                e.stopPropagation();
                e.preventDefault();
              }}
              onPointerDown={(e) => {
                e.stopPropagation();
              }}
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                if (!disabled) {
                  setShowDeletePopup(true);
                  onToggleDeletePopup?.(true);
                }
              }}
              className={cn(
                "input-border flex h-6 w-6 items-center justify-center rounded-md border bg-[#08001480] transition-colors",
                disabled
                  ? "cursor-not-allowed opacity-50"
                  : "cursor-pointer hover:bg-white/10",
              )}
            >
              <AppIcon
                src="/assets/delete-icon.svg#id"
                width={13}
                height={14}
              />
            </button>
          </div>
        </div>
      </div>

      {showDeletePopup &&
        createPortal(
          <div className="fixed inset-0 z-[10000]">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => {
                setShowDeletePopup(false);
                onToggleDeletePopup?.(false);
              }}
            />
            <div className="relative z-[10001] flex h-full w-full items-center justify-center">
              <DeleteCard
                className="pointer-events-auto"
                title="Supprimer le widget"
                handleDelete={() => {
                  handleDelete();
                  onToggleDeletePopup?.(false);
                }}
                onClose={() => {
                  setShowDeletePopup(false);
                  onToggleDeletePopup?.(false);
                }}
                titleButton="Oui, supprimer"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

export default SavedWidgetCard;
