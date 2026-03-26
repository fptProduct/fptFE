import { useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";

import CommonLogout from "@/components/common/common-logout";

import useCheckAdmin from "@/hooks/use-check-admin";
import { cn } from "@/lib/utils";
import { Logout } from "@/services/app/logout";
import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

interface UserDropdownProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
}

const UserDropdown = ({ isOpen, isCollapsed, onClose }: UserDropdownProps) => {
  const user = useUserStores((state) => state.user!);
  const navigate = useNavigate();
  const isAdminMode = useCheckAdmin();

  const [isOpenLogout, setIsOpenLogout] = useState(false);

  if (!isOpen) return null;

  const onLogout = () => {
    Logout();
    navigate(RouteNames.SignIn);
    onClose();
  };

  const menuItems: Array<{
    label: string;
    to: string;
    className: string;
    onClick?: () => void;
  }> = [
    {
      label: "Profil",
      to: RouteNames.Profile,
      className: "text-white/80",
    },
    {
      label: "Facturation",
      to: RouteNames.Billing,
      className: "text-white/80",
    },
    {
      label: "Suivie de commande",
      to: RouteNames.OrderTracking,
      className: "text-white/80",
    },
    {
      label: "Notifications",
      to: RouteNames.ManageNotifications,
      className: "text-white/80",
    },
  ];

  const visibleItems = user.adminRole
    ? menuItems.filter(
        (item) =>
          item.label !== "Facturation" &&
          item.label !== "Suivie de commande" &&
          item.label !== "Notifications",
      )
    : menuItems;

  return createPortal(
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className={cn(
          "fixed left-[10px] top-[50px] z-50",
          isAdminMode
            ? isCollapsed
              ? "top-[98px]"
              : "top-[91px]"
            : isCollapsed
              ? "top-[55px]"
              : "top-[48px]",
          "min-w-[var(--sidebar-full-width)] overflow-hidden rounded-xl border border-white/10",
        )}
      >
        <div className="relative">
          <div className="background-card-4 input-border filter-blur absolute inset-0" />
          <div className="relative flex flex-col gap-1 p-[10px]">
            {visibleItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className={cn(
                  "rounded-lg px-2 py-[6px] text-sm transition-colors hover:bg-lavenderGray/20",
                  item.className,
                )}
                onClick={item.onClick}
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              className={cn(
                "rounded-lg px-2 py-[6px] text-left text-sm text-white/80 transition-colors hover:bg-lavenderGray/20",
              )}
              onClick={() => setIsOpenLogout(true)}
            >
              Se déconnecter
            </button>
          </div>
        </div>
      </div>
      <CommonLogout
        isOpenLogout={isOpenLogout}
        setIsOpenLogout={setIsOpenLogout}
        onLogout={onLogout}
      />
    </>,
    document.body,
  );
};

export default UserDropdown;
