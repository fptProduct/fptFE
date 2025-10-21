import { useMemo } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import type { Variants } from "framer-motion";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { Logout } from "@/services/app/logout";
import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

import ButtonReturn from "../dashboard/_components/button-return";

interface SidebarAccountProps {
  className?: string;
}

const NAVIGATION_LINKS_USER = [
  {
    to: RouteNames.Profile,
    label: "Profil",
  },
  {
    to: RouteNames.Billing,
    label: "Facturation",
  },
  // {
  //   to: RouteNames.DashBoard,
  //   label: "Suivie de commande",
  // },
  {
    to: RouteNames.ManageNotifications,
    label: "Notifications",
  },
];

const NAVIGATION_LINKS_SUPER_ADMIN = [
  {
    to: RouteNames.Profile,
    label: "Profil",
  },
  // {
  //   to: RouteNames.DashBoard,
  //   label: "Suivie de commande",
  // },
  {
    to: RouteNames.ManageNotifications,
    label: "Notifications",
  },
];

const linkVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 100,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.3,
    },
  },
};

const SidebarAccount = ({ className }: SidebarAccountProps) => {
  const user = useUserStores((state) => state.user!);
  const navigate = useNavigate();

  const currentNavigationLinks = useMemo(() => {
    switch (true) {
      case user.adminRole === "ADMIN":
        return NAVIGATION_LINKS_SUPER_ADMIN;
      default:
        return NAVIGATION_LINKS_USER;
    }
  }, [user.adminRole]);

  const handleLogout = () => {
    Logout();
    navigate(RouteNames.SignIn);
  };

  const handleRedirect = () => {
    navigate(RouteNames.DashBoard);
  };

  return (
    <div
      className={cn(
        "input-border fixed left-0 top-0 flex min-h-screen w-[220px] flex-col gap-2 border-r bg-almostTransparentWhite p-3",
        className,
      )}
    >
      <ButtonReturn onClick={handleRedirect} />
      <nav className="mt-[15px] flex flex-col space-y-2">
        {currentNavigationLinks.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                "w-full rounded-[6px] px-2 py-[6px] text-sm font-medium transition-all duration-300 hover:bg-faintWhite",
                isActive && "bg-faintWhite text-white",
              )
            }
          >
            <motion.p
              variants={linkVariants}
              initial="hidden"
              animate="visible"
            >
              {item.label}
            </motion.p>
          </NavLink>
        ))}
      </nav>
      <div
        className="mt-2 cursor-pointer rounded-[6px] px-2 py-[6px] text-sm font-medium transition-all duration-300 hover:bg-faintWhite"
        onClick={handleLogout}
      >
        <motion.p variants={linkVariants} initial="hidden" animate="visible">
          Se déconnecter
        </motion.p>
      </div>
    </div>
  );
};

export default SidebarAccount;
