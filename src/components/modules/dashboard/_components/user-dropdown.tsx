import { useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";

import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";

import useCheckAdmin from "@/hooks/use-check-admin";
import { cn } from "@/lib/utils";
import { Logout } from "@/services/app/logout";
import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

interface UserDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserDropdown = ({ isOpen, onClose }: UserDropdownProps) => {
  const user = useUserStores((state) => state.user!);
  const navigate = useNavigate();
  const isAdminMode = useCheckAdmin();

  const [isOpenLogout, setIsOpenLogout] = useState(false);

  if (!isOpen) return null;

  const onLogout = async () => {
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
    {
      label: "Se déconnecter",
      to: "#",
      className: "text-white/80",
      onClick: () => setIsOpenLogout(true),
    },
  ];

  const visibleItems = user.adminRole
    ? menuItems.filter((item) => item.label !== "Facturation")
    : menuItems;

  return createPortal(
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div
        className={cn(
          "fixed left-[10px] top-[50px] z-50",
          isAdminMode ? "top-[93px]" : "top-[50px]",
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
          </div>
        </div>
      </div>
      <>
        <Overlay
          isOpen={isOpenLogout}
          onClose={() => setIsOpenLogout(false)}
          className="z-[9999]"
        />
        <DeleteCard
          className={cn(
            "fixed left-1/2 top-1/2 z-[10000] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
            isOpenLogout ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          title="Se déconnecter du compte"
          onClose={() => setIsOpenLogout(false)}
          handleDelete={onLogout}
          titleButton="Oui, se déconnecter"
        />
      </>
    </>,
    document.body,
  );
};

export default UserDropdown;
