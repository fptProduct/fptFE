import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import LimitPopup from "@/components/common/limit-popup";

import Burger from "@/assets/burger.svg";
import Dashboard from "@/assets/Dashboard.svg";
import Mes from "@/assets/logo-icon.svg";
import Notification from "@/assets/Notfication.svg";
import Parrainage from "@/assets/Parrainage.svg";
import Seller from "@/assets/seller-icon.svg";
import User from "@/assets/user-icon.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";

import MenuItems from "./menu";

const NAVIGATION_LINKS_USER = [
  {
    id: "dashboard",
    icon: Dashboard,
    label: "Dashboard",
    to: RouteNames.DashBoard,
  },
  {
    id: "notifications",
    icon: Notification,
    label: "Notifications",
    to: RouteNames.Notifications,
  },
  {
    id: "mes-glowave",
    icon: Mes,
    label: "GloWave Profile",
    to: RouteNames.MesGloWave,
  },
  // {
  //   id: "parrainage",
  //   icon: Parrainage,
  //   label: "Parrainage",
  //   to: RouteNames.Sponsorship,
  // },
  {
    id: "menu",
    icon: Burger,
    label: "Menu",
    to: "#",
  },
];
const NAVIGATION_LINKS_SALE = [
  {
    id: "dashboard",
    icon: Dashboard,
    label: "Dashboard",
    to: RouteNames.DashBoard,
  },
  {
    id: "notifications",
    icon: Notification,
    label: "Notifications",
    to: RouteNames.Notifications,
  },
  {
    id: "mes-glowave",
    icon: Mes,
    label: "GloWave Profile",
    to: RouteNames.MesGloWave,
  },
  {
    id: "mes-clients",
    icon: Parrainage,
    label: "Mes Clients",
    to: RouteNames.MesClients,
  },
  {
    id: "menu",
    icon: Burger,
    label: "Menu",
    to: "#",
  },
];

const NAVIGATION_LINKS_SUPER_ADMIN = [
  {
    id: "dashboard",
    icon: Dashboard,
    label: "Dashboard",
    to: RouteNames.DashBoard,
  },
  {
    id: "customer-accounts",
    icon: User,
    label: "Comptes clients",
    to: RouteNames.CustomerAccounts,
  },
  {
    id: "resellers",
    icon: Seller,
    label: "Revendeurs",
    to: RouteNames.Resellers,
  },

  {
    id: "menu",
    icon: Burger,
    label: "Menu",
    to: "#",
  },
];

const SidebarIphone = () => {
  const location = useLocation();
  const user = useUserStores((state) => state.user!);
  const { tier } = useMembershipStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationLimitPopupOpen, setIsNotificationLimitPopupOpen] =
    useState(false);

  const currentNavigationLinks = useMemo(() => {
    switch (true) {
      case user.adminRole === "ADMIN" && user.userType === "R":
        return NAVIGATION_LINKS_SUPER_ADMIN;
      case user.userType === "R":
        return NAVIGATION_LINKS_SALE;
      default:
        return NAVIGATION_LINKS_USER;
    }
  }, [user.adminRole, user.userType]);

  useLockScroll(isMenuOpen || isNotificationLimitPopupOpen);

  const handleMenuClick = (
    e: React.MouseEvent,
    itemId: string,
    itemTo: string,
  ) => {
    if (itemId === "menu") {
      e.preventDefault();
      setIsMenuOpen(!isMenuOpen);
      return;
    }

    if (
      tier === "FREE" &&
      currentNavigationLinks === NAVIGATION_LINKS_USER &&
      itemTo === RouteNames.Notifications
    ) {
      e.preventDefault();
      setIsNotificationLimitPopupOpen(true);
      return;
    }

    if (isMenuOpen) setIsMenuOpen(false);
  };

  return (
    <>
      {/* Menu overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <div onClick={(e) => e.stopPropagation()}>
            <MenuItems
              isOpen={isMenuOpen}
              onRequestClose={() => setIsMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-GunmetalGray bg-black px-4 py-2 pb-4 lg:hidden">
        <nav className="flex items-center justify-between">
          {currentNavigationLinks.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.id === "menu" && isMenuOpen);

            return (
              <Link
                key={item.id}
                to={item.to}
                onClick={(e) => handleMenuClick(e, item.id, item.to)}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1",
                  active ? "text-white" : "text-lavenderGray",
                )}
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  className={cn(
                    "size-5",
                    active ? "brightness-0 invert filter" : "opacity-70",
                  )}
                />
                <span className="text-[10px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <LimitPopup
        isOpen={isNotificationLimitPopupOpen}
        onClose={() => setIsNotificationLimitPopupOpen(false)}
      >
        <div>
          <p>
            Cette fonctionnalité n'est pas disponible avec votre formule
            actuelle.
          </p>
          <p>
            Activez une offre supérieure et engagez votre réseau en temps réel.
          </p>
        </div>
      </LimitPopup>
    </>
  );
};

export default SidebarIphone;
