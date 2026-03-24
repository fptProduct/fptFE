import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import NotificationAdminPopup from "@/components/app/notification-admin-popup";
import CloseButton from "@/components/common/close-button";
import LimitPopup from "@/components/common/limit-popup";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import Dashboard from "@/assets/Dashboard.svg";
import Left from "@/assets/left.svg";
import Logo from "@/assets/Logo-1.svg";
import Mes from "@/assets/logo-glowave-icon.svg";
import LogoGloware from "@/assets/LogoGlowave.svg";
import Members from "@/assets/Members.svg";
import Notification from "@/assets/Notfication.svg";
import Parrainage from "@/assets/Parrainage.svg";
import Prospects from "@/assets/Prospects.svg";
import Question from "@/assets/Question.svg";
import Seller from "@/assets/seller-icon.svg";
import Shop from "@/assets/shop-icon.svg";
import Statistiques from "@/assets/Statistiques.svg";
import User from "@/assets/user-icon.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { AppActions } from "@/services/app/actions";
import { APP_VERSION } from "@/services/app/constants";
import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";
import { getSocket } from "@/socket";

import NotificationSidebar from "./notification-sidebar";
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
    label: "GloWave Profile",
    alt: "GloWave Profile",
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
    to: RouteNames.Shop,
    icon: Shop,
    label: "Shop",
    alt: "Shop",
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
  // {
  //   to: RouteNames.Sponsorship,
  //   icon: Parrainage,
  //   label: "Parrainage",
  //   alt: "Parrainage",
  // },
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
    label: "GloWave Profile",
    alt: "GloWave Profile",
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
    to: RouteNames.Shop,
    icon: Shop,
    label: "Shop",
    alt: "Shop",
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
    to: RouteNames.CustomerAccounts,
    icon: User,
    label: "Comptes clients",
    alt: "Comptes clients",
  },
  {
    to: RouteNames.Resellers,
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
  { label: "FAQ", to: "https://www.glowave.app/support" },
  { label: "Contact support", to: "https://www.glowave.app/support" },
];

interface SideBarProps {
  isCollapsed: boolean;
  className?: string;
}
// Navigation links based on user role
const SideBar = ({ isCollapsed, className }: SideBarProps) => {
  const location = useLocation();
  const user = useUserStores((state) => state.user!);
  const { totalGlowave, fetchMembership, getPackageName, tier } =
    useMembershipStore();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationLimitPopupOpen, setIsNotificationLimitPopupOpen] =
    useState(false);
  const [isProspectsLimitPopupOpen, setIsProspectsLimitPopupOpen] =
    useState(false);
  const [isMembersLimitPopupOpen, setIsMembersLimitPopupOpen] = useState(false);
  const [isStatisticsLimitPopupOpen, setIsStatisticsLimitPopupOpen] =
    useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isShowSubscription, setIsShowSubscription] = useState(false);
  const [totalNotification, setTotalNotification] = useState(0);
  const [popupData, setPopupData] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    content?: string;
  }>({
    isOpen: false,
    title: "",
    description: "",
    content: "",
  });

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

  useLockScroll(
    isNotificationLimitPopupOpen ||
      isProspectsLimitPopupOpen ||
      isMembersLimitPopupOpen ||
      isStatisticsLimitPopupOpen,
  );

  const handleNotification = (newCount: number) => {
    setTotalNotification(newCount);
  };

  useEffect(() => {
    const token = AppActions.getAccessToken();

    const socket = getSocket();

    if (!socket) {
      return;
    }

    socket.emit("subscribe", {
      token: token,
    });

    socket.on("unread_notification", handleNotification);

    return () => {
      socket.off("unread_notification", handleNotification);
    };
  }, []);

  // Fetch membership when location changes to dashboard
  useEffect(() => {
    if (!user.adminRole) {
      fetchMembership();
    }
  }, [user.adminRole, fetchMembership]);

  // Set notification count on mount
  useEffect(() => {
    if (user) {
      setTotalNotification(user.notificationUnreadCount);
    } else {
      setTotalNotification(0);
    }
  }, []);

  useEffect(() => {
    if (
      location.state?.isOpen &&
      location.state?.title &&
      location.state?.body
    ) {
      setPopupData({
        isOpen: true,
        title: location.state.title,
        description: location.state.body,
        content: location.state.content || "",
      });
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  return (
    <div
      className={cn(
        "fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-GunmetalGray bg-shadowGrape px-3 py-3 transition-all duration-200 ease-in-out",
        className,
      )}
      style={{
        width: isCollapsed ? "65px" : "220px",
      }}
    >
      {/* Header */}
      <div className="relative">
        <div
          className={cn(
            "hover:background-card-3 mb-[15px] flex cursor-pointer items-center gap-[10px] transition-all duration-500 ease-in-out",
            isCollapsed
              ? "member-background card-border-5 rounded-[20px] p-[10px]"
              : "background-card-4 rounded-[6px] px-2 py-[6px]",
          )}
          style={{
            borderRadius: isCollapsed ? "20px" : "6px",
            transition:
              "border-radius 500ms ease-in-out, padding 500ms ease-in-out, background-color 500ms ease-in-out",
          }}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <img
            src={Logo}
            alt="logo"
            className="size-[18px] transition-transform duration-500 ease-in-out"
          />
          {!isCollapsed && (
            <div className="flex flex-1 items-center justify-between overflow-hidden">
              <span className="line-clamp-1 flex-1 break-all text-sm text-white transition-opacity duration-500 ease-in-out">
                {user.email}
              </span>
              <img
                src={Left}
                alt="left"
                className={cn(
                  "transition-transform duration-500 ease-in-out",
                  isDropdownOpen && "rotate-90",
                )}
              />
            </div>
          )}
        </div>
        <UserDropdown
          isOpen={isDropdownOpen}
          isCollapsed={isCollapsed}
          onClose={() => setIsDropdownOpen(false)}
        />
      </div>

      {/* Main nav */}
      <nav className="flex flex-col gap-2">
        {currentNavigationLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            onClick={(e) => {
              if (
                tier === "FREE" &&
                currentNavigationLinks === NAVIGATION_LINKS_USER &&
                (link.to === RouteNames.Notifications ||
                  link.to === RouteNames.Prospects ||
                  link.to === RouteNames.Statistiques)
              ) {
                e.preventDefault();
                if (link.to === RouteNames.Notifications) {
                  setIsNotificationLimitPopupOpen(true);
                } else if (link.to === RouteNames.Prospects) {
                  setIsProspectsLimitPopupOpen(true);
                } else if (link.to === RouteNames.Statistiques) {
                  setIsStatisticsLimitPopupOpen(true);
                }
              }

              if (
                (tier === "FREE" || tier === "BASIC") &&
                link.to === RouteNames.Membres
              ) {
                e.preventDefault();
                setIsMembersLimitPopupOpen(true);
              }
            }}
            className={cn(
              "flex items-center gap-3 text-white transition-all duration-500 ease-in-out",
              "hover:bg-lavenderGray/20 hover:shadow-md",
              isCollapsed
                ? "rounded-[20px] p-[11px]"
                : "rounded-[6px] px-2 py-[6px]",
              // check route
              location.pathname.startsWith(link.to) && "background-card-2",
            )}
            style={{
              borderRadius: isCollapsed ? "20px" : "6px",
              transition:
                "border-radius 500ms ease-in-out, padding 500ms ease-in-out",
            }}
          >
            <img
              src={link.icon}
              alt={link.alt}
              className={cn(
                "size-[18px] transition-all duration-500 ease-in-out group-hover:scale-110",
                location.pathname.startsWith(link.to) && "brightness-0 invert",
              )}
            />
            {!isCollapsed && (
              <span className="whitespace-nowrap text-sm transition-opacity duration-500 ease-in-out">
                {link.label}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* footer nav*/}
      {user.adminRole === "ADMIN" ? (
        <div className="mt-auto flex flex-col items-center gap-2">
          <img
            src={LogoGloware}
            alt="logo Gloware"
            className={cn(
              "h-[25px] w-[100px] transition-opacity duration-500 ease-in-out",
              isCollapsed && "hidden opacity-0",
            )}
          />
          <span
            className={cn(
              "font-medium transition-opacity duration-500 ease-in-out",
              isCollapsed && "hidden opacity-0",
            )}
            style={{ color: "#9d96b0", fontSize: "11px" }}
          >
            {APP_VERSION}
          </span>
        </div>
      ) : (
        <div className="mt-auto">
          <div
            className={cn(
              "grid transition-all duration-500 ease-in-out",
              isCollapsed
                ? "grid-rows-[0fr] opacity-0"
                : "grid-rows-[1fr] opacity-100",
            )}
          >
            <div className="overflow-hidden">
              <div className="mb-[60px]">
                <PackProgress
                  packageName={getPackageName()}
                  total={totalGlowave}
                  // onManage={() => setIsShowSubscription(true)}
                />
              </div>
            </div>
          </div>

          <div
            className={cn(
              "flex flex-col gap-0.5 transition-all duration-500 ease-in-out",
            )}
          >
            <div
              className={cn(
                "-ml-3 flex items-end transition-all duration-500 ease-in-out",
                isCollapsed ? "justify-center" : "justify-between",
              )}
            >
              <img
                src={LogoGloware}
                alt="logo Gloware"
                className={cn(
                  "h-[25px] w-[100px] transition-all duration-700 ease-in-out",
                  isCollapsed && "hidden opacity-0",
                )}
              />
              <div
                className={cn(
                  "ml-auto flex items-center gap-3 transition-all duration-500 ease-in-out",
                  isCollapsed && "ml-0 flex-col gap-2",
                )}
              >
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger>
                    <img
                      src={Question}
                      alt="question"
                      className="size-[18px]"
                    />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    side="bottom"
                    align="start"
                    sideOffset={5}
                    className="background-calendar rounded-xl border-none p-2 backdrop-blur-[60px] backdrop-filter"
                  >
                    {FOOTER_MENU_ITEMS.map((item) => (
                      <DropdownMenuItem
                        key={item.label}
                        className="cursor-pointer rounded-lg px-3 py-2 text-white hover:bg-faintWhite"
                      >
                        <a
                          href={item.to}
                          target="_blank"
                          className="block w-full"
                        >
                          {item.label}
                        </a>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu
                  open={isNotificationOpen}
                  onOpenChange={setIsNotificationOpen}
                  modal={false}
                >
                  <DropdownMenuTrigger>
                    <div className="relative">
                      <img
                        src={Notification}
                        alt="notification"
                        className="size-[18px]"
                      />
                      {totalNotification > 0 && (
                        <div className="absolute right-0 top-0 flex size-[8px] items-center justify-center rounded-full bg-crimsonBloom"></div>
                      )}
                    </div>
                  </DropdownMenuTrigger>

                  {isNotificationOpen && (
                    <NotificationSidebar
                      onClose={() => setIsNotificationOpen(false)}
                      onOpenPopup={(title, description, content) => {
                        setPopupData({
                          isOpen: true,
                          title,
                          description,
                          content,
                        });
                        setIsNotificationOpen(false);
                      }}
                    />
                  )}
                </DropdownMenu>
              </div>
            </div>
            <span
              className={cn(
                "font-medium transition-opacity duration-500 ease-in-out",
                isCollapsed && "hidden opacity-0",
              )}
              style={{ color: "#9d96b0", fontSize: "11px" }}
            >
              {APP_VERSION}
            </span>
          </div>
        </div>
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
            </div>
          </div>
        </div>
      )}

      <NotificationAdminPopup
        isOpen={popupData.isOpen}
        title={popupData.title}
        description={popupData.description}
        content={popupData.content}
        onClose={() => {
          setPopupData({
            isOpen: false,
            title: "",
            description: "",
            content: "",
          });
        }}
      />

      <LimitPopup
        isOpen={isNotificationLimitPopupOpen}
        onClose={() => setIsNotificationLimitPopupOpen(false)}
        className="w-[480px]"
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

      <LimitPopup
        isOpen={isProspectsLimitPopupOpen}
        onClose={() => setIsProspectsLimitPopupOpen(false)}
        className="w-[480px]"
      >
        <div>
          <p>Ne laissez plus passer d'opportunités.</p>
          <p>
            Débloquez la récupération de prospects et exploitez pleinement le
            potentiel de votre GloWave.
          </p>
        </div>
      </LimitPopup>

      <LimitPopup
        isOpen={isMembersLimitPopupOpen}
        onClose={() => setIsMembersLimitPopupOpen(false)}
        className="w-[480px]"
      >
        <div>
          <p>Cette fonctionnalité est réservée à l'offre Business.</p>
          <p>
            Évoluez vers Business et structurez vos équipes en toute simplicité.
          </p>
        </div>
      </LimitPopup>

      <LimitPopup
        isOpen={isStatisticsLimitPopupOpen}
        onClose={() => setIsStatisticsLimitPopupOpen(false)}
        className="w-[480px]"
      >
        <div>
          <p>
            Les statistiques sont disponibles à partir de la formule supérieure.
          </p>
          <p>Évoluez et suivez l'impact de vos GloWave en temps réel.</p>
        </div>
      </LimitPopup>
    </div>
  );
};

export default SideBar;
