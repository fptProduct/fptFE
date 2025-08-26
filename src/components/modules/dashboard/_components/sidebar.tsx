import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import SubscriptionPricing from "@/components/app/popup-subcription/components/subscriptionPricing";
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

import Dashboard from "@/assets/Dashboard.svg";
import Left from "@/assets/left.svg";
import Logo from "@/assets/Logo.svg";
import Mes from "@/assets/logo-icon.svg";
import LogoGloware from "@/assets/LogoGlowave.svg";
import Members from "@/assets/Members.svg";
import Notification from "@/assets/Notfication.svg";
import Parrainage from "@/assets/Parrainage.svg";
import Prospects from "@/assets/Prospects.svg";
import Question from "@/assets/Question.svg";
import Seller from "@/assets/seller-icon.svg";
import Statistiques from "@/assets/Statistiques.svg";
import User from "@/assets/user-icon.svg";
import { cn } from "@/lib/utils";
import { SUBSCRIPTION_PLAN } from "@/services/app/constants";
import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";
import { getValidatedUserRole, USER_ROLES } from "@/utils/get-role";

import PackProgress from "./pack-progress";
import UserDropdown from "./user-dropdown";

import "@/index.css";

const NAVIGATION_LINKS_USER = [
  {
    to: RouteNames.DashBoard,
    icon: Dashboard,
    label: "Dashboard",
    alt: "Dashboard",
  },
  {
    to: RouteNames.MesGloWave,
    icon: Mes,
    label: "Mes GloWave",
    alt: "Mes GloWave",
  },
  {
    to: RouteNames.Notifications,
    icon: Notification,
    label: "Notifications",
    alt: "Notifications",
  },
  {
    to: RouteNames.Prospects,
    icon: Prospects,
    label: "Prospects",
    alt: "Prospects",
  },
  {
    to: RouteNames.Statistiques,
    icon: Statistiques,
    label: "Statistiques",
    alt: "Statistiques",
  },
  {
    to: RouteNames.Membres,
    icon: Members,
    label: "Membres",
    alt: "Membres",
  },
  {
    to: RouteNames.Sponsorship,
    icon: Parrainage,
    label: "Parrainage",
    alt: "Parrainage",
  },
];

const NAVIGATION_LINKS_SALE = [
  {
    to: RouteNames.DashBoard,
    icon: Dashboard,
    label: "Dashboard",
    alt: "Dashboard",
  },
  {
    to: RouteNames.MesGloWave,
    icon: Mes,
    label: "Mes GloWave",
    alt: "Mes GloWave",
  },
  {
    to: RouteNames.Notifications,
    icon: Notification,
    label: "Notifications",
    alt: "Notifications",
  },
  {
    to: RouteNames.Prospects,
    icon: Prospects,
    label: "Prospects",
    alt: "Prospects",
  },
  {
    to: RouteNames.Statistiques,
    icon: Statistiques,
    label: "Statistiques",
    alt: "Statistiques",
  },
  {
    to: RouteNames.Membres,
    icon: Members,
    label: "Membres",
    alt: "Membres",
  },
  {
    to: RouteNames.MesClients,
    icon: Parrainage,
    label: "Mes Clients",
    alt: "Mes Clients",
  },
];

const NAVIGATION_LINKS_SUPER_ADMIN = [
  {
    to: RouteNames.DashBoard,
    icon: Dashboard,
    label: "Dashboard",
    alt: "Dashboard",
  },
  {
    to: "#",
    icon: User,
    label: "Comptes clients",
    alt: "Comptes clients",
  },
  {
    to: "#",
    icon: Seller,
    label: "Revendeurs",
    alt: "Revendeurs",
  },
  {
    to: RouteNames.Statistiques,
    icon: Statistiques,
    label: "Statistiques",
    alt: "Statistiques",
  },
  {
    to: RouteNames.Notifications,
    icon: Notification,
    label: "Notifications",
    alt: "Notifications",
  },
];

const FOOTER_MENU_ITEMS = [
  { label: "FAQ" },
  { label: "Contact support" },
  { label: "Rejoindre la communauté" },
  { label: "Conditions" },
];

interface SideBarProps {
  isCollapsed: boolean;
}
// Navigation links based on user role
const SideBar = ({ isCollapsed }: SideBarProps) => {
  const location = useLocation();
  const user = useUserStores((state) => state.user!);
  const { usedGlowaves, totalGlowaves, fetchMembership } = useMembershipStore();
  const role = getValidatedUserRole();

  const [open, setOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isShowSubscription, setIsShowSubscription] = useState(false);
  const [pricingPlan, setPricingPlan] = useState(SUBSCRIPTION_PLAN.MONTH);
  const [memberCount, setMemberCount] = useState(1);

  const currentNavigationLinks = useMemo(() => {
    switch (role) {
      case USER_ROLES.USER:
        return NAVIGATION_LINKS_USER;
      case USER_ROLES.SALE:
        return NAVIGATION_LINKS_SALE;
      case USER_ROLES.SUPER_ADMIN:
        return NAVIGATION_LINKS_SUPER_ADMIN;
      default:
        return NAVIGATION_LINKS_USER;
    }
  }, [role]);

  useEffect(() => {
    fetchMembership();
  }, []);

  return (
    <div
      className={cn(
        "fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-GunmetalGray px-3 py-3 transition-all duration-300",
        isCollapsed
          ? "w-[var-(--sidebar-collapsed-width)]"
          : "w-[var(--sidebar-full-width)]",
      )}
    >
      {/* Header */}
      <div className="relative">
        <div
          className="mb-[15px] flex cursor-pointer items-center gap-2 rounded-[6px] bg-deepPurple px-2 py-[6px] transition-all duration-200 hover:bg-opacity-80 hover:shadow-lg"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <img
            src={Logo}
            alt="logo"
            className="size-[18px] transition-transform duration-200 hover:scale-110"
          />
          {!isCollapsed && (
            <>
              <span className="line-clamp-1 flex-1 break-all text-sm text-white/80">
                {role === USER_ROLES.SUPER_ADMIN ? "Super Admin" : user.email}
              </span>
              <img
                src={Left}
                alt="left"
                className={cn(
                  "transition-transform duration-200",
                  isDropdownOpen ? "rotate-90" : "hover:translate-x-1",
                )}
              />
            </>
          )}
        </div>
        <UserDropdown
          isOpen={isDropdownOpen}
          onClose={() => setIsDropdownOpen(false)}
        />
      </div>

      {/* Main nav */}
      <nav className="flex flex-col gap-2">
        {currentNavigationLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className={cn(
              "flex items-center gap-3 rounded-[6px] px-2 py-[6px] text-white transition-all duration-200",
              "hover:bg-lavenderGray/20 hover:shadow-md",
              // check route
              location.pathname.startsWith(link.to) && "bg-GunmetalGray",
            )}
          >
            <img
              src={link.icon}
              alt={link.alt}
              className="size-[18px] transition-transform duration-200 group-hover:scale-110"
            />
            {!isCollapsed && (
              <span className="whitespace-nowrap text-sm">{link.label}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* footer nav*/}
      {role !== USER_ROLES.SUPER_ADMIN ? (
        <div className={cn("mt-auto", isCollapsed && "hidden")}>
          <div className="mb-[60px]">
            <PackProgress
              current={usedGlowaves}
              total={totalGlowaves}
              onManage={() => setIsShowSubscription(true)}
            />
          </div>

          <div className="flex items-end justify-between">
            <img
              src={LogoGloware}
              alt="logo Gloware"
              className="h-[25px] w-[100px] transition-transform duration-200 hover:scale-105"
            />
            <div className="flex items-center gap-3">
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger className="transition-transform duration-200 hover:scale-110">
                  <img src={Question} alt="question" className="size-[18px]" />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side="bottom"
                  align="end"
                  sideOffset={10}
                  alignOffset={-210}
                  className="background-calendar mb-2 w-56 rounded-xl border-none p-2 backdrop-blur-[60px] backdrop-filter"
                >
                  {FOOTER_MENU_ITEMS.map((item) => (
                    <DropdownMenuItem
                      key={item.label}
                      className="cursor-pointer rounded-lg px-3 py-2 text-white hover:bg-faintWhite"
                    >
                      {item.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu open={open} onOpenChange={setOpen} modal={false}>
                <DropdownMenuTrigger asChild>
                  <button className="transition-transform duration-200 hover:scale-110">
                    <img
                      src={Notification}
                      alt="notification"
                      className="size-[18px]"
                    />
                  </button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  side="bottom"
                  align="end"
                  sideOffset={10}
                  alignOffset={-350}
                  className="border-color background-calendar left-10 h-[185px] w-[370px] rounded-xl p-0 backdrop-blur-[60px] backdrop-filter"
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
                  <DropdownMenuGroup>
                    <p className="mx-[10px] my-1 text-sm text-white">
                      Aucune notification
                    </p>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      ) : (
        <img
          src={LogoGloware}
          alt="logo Gloware"
          className={cn(
            "mx-auto mb-3 mt-auto h-[25px] w-[100px]",
            isCollapsed && "hidden",
          )}
        />
      )}

      {isShowSubscription && (
        <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsShowSubscription(false)}
            style={{ zIndex: 51 }}
          />
          <div className="flex min-h-full items-center justify-center">
            <div
              className="filter-blur h-full rounded-xl bg-glassWhite px-6 py-6"
              onClick={(e) => e.stopPropagation()}
              style={{ zIndex: 52 }}
            >
              <div className="flex items-center justify-between">
                <p>Modification du pack</p>
                <CloseButton onClose={() => setIsShowSubscription(false)} />
              </div>
              <SubscriptionPricing
                setCheck={() => setIsShowSubscription(false)}
                pricingPlan={pricingPlan}
                setPricingPlan={setPricingPlan}
                memberCount={memberCount}
                setMemberCount={setMemberCount}
                className=""
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SideBar;
