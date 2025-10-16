import { useMemo } from "react";
import { NavLink } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

interface NavbarAccountMobileProps {
  className?: string;
  classNameContent?: string;
}

const NAVIGATION_LINKS_USER = [
  {
    to: RouteNames.Profile,
    icon: "/assets/user-icon.svg#id",
  },
  {
    to: RouteNames.Billing,
    icon: "/assets/wallet-icon.svg#id",
  },
  // {
  //   to: RouteNames.DashBoard,
  //   icon: "/assets/box-open-icon.svg#id",
  // },
  {
    to: RouteNames.ManageNotifications,
    icon: "/assets/notification-icon.svg#id",
  },
];

const NAVIGATION_LINKS_SUPER_ADMIN = [
  {
    to: RouteNames.Profile,
    icon: "/assets/user-icon.svg#id",
  },
  // {
  //   to: RouteNames.DashBoard,
  //   icon: "/assets/box-open-icon.svg#id",
  // },
  {
    to: RouteNames.ManageNotifications,
    icon: "/assets/notification-icon.svg#id",
  },
];

const NavbarAccountMobile = ({
  className = "",
  classNameContent = "",
}: NavbarAccountMobileProps) => {
  const user = useUserStores((state) => state.user!);

  const currentNavigationLinks = useMemo(() => {
    switch (true) {
      case user.adminRole === "ADMIN":
        return NAVIGATION_LINKS_SUPER_ADMIN;
      default:
        return NAVIGATION_LINKS_USER;
    }
  }, [user.adminRole]);
  return (
    <div
      className={cn(
        "drop-shadow-navbar mx-auto h-[50px] max-w-[560px] rounded-[60px]",
        className,
      )}
    >
      <div
        className={cn(
          "input-border inner-shadow-navbar flex h-full gap-1 border p-1 inherit-rounded",
          classNameContent,
        )}
      >
        {currentNavigationLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "flex flex-1 items-center justify-center rounded-[50px] border border-transparent text-textMeglowave transition-all duration-300 hover:border-[#FFFFFF1F] hover:bg-faintWhite hover:text-white",
                isActive && "input-border bg-faintWhite text-white",
              )
            }
          >
            <AppIcon src={item.icon || ""} width={18} height={18} />
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default NavbarAccountMobile;
