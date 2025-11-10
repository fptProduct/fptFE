import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import Choice from "@/components/app/popup-gen-me/components/choice";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";

import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { Logout } from "@/services/app/logout";
import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";

import PackProgress from "./pack-progress";
import ProfileChoice from "./profile-choice";

const MENU_ITEMS_USER = [
  {
    to: RouteNames.Prospects,
    icon: "/assets/prospects-icon.svg#id",
    label: "Prospects",
    alt: "Prospects",
  },
  {
    to: RouteNames.Shop,
    icon: "/assets/shop-icon.svg#id",
    label: "Shop",
    alt: "Shop",
  },
  {
    to: RouteNames.Statistiques,
    icon: "/assets/statistiques-icon.svg#id",
    label: "Statistiques",
    alt: "Statistiques",
  },
  {
    to: RouteNames.Membres,
    icon: "/assets/member-icon.svg#id",
    label: "Membres",
    alt: "Membres",
  },
];

const MENU_ITEMS_SUPER_ADMIN = [
  {
    to: RouteNames.Statistiques,
    icon: "/assets/statistiques-icon.svg#id",
    label: "Statistiques",
    alt: "Statistiques",
  },
  {
    to: RouteNames.Notifications,
    icon: "/assets/notification-icon.svg#id",
    label: "Notifications",
    alt: "Notifications",
  },
];

const MENU_ITEMS_ACCOUNT = [
  {
    to: RouteNames.Profile,
    icon: "/assets/member-icon.svg#id",
    label: "Profil",
    alt: "Profil",
  },
  {
    to: RouteNames.Billing,
    icon: "/assets/wallet-icon.svg#id",
    label: "Facturation",
    alt: "Facturation",
  },
  {
    to: RouteNames.OrderTracking,
    icon: "/assets/order-icon.svg#id",
    label: "Commande",
    alt: "Commande",
  },
  {
    to: RouteNames.ManageNotifications,
    icon: "/assets/notification-icon.svg#id",
    label: "Notifications",
    alt: "Notifications",
  },
];

const MENU_ITEMS_SUPPORT = [
  {
    to: RouteNames.FAQ,
    icon: "/assets/faq-icon.svg#id",
    label: "FAQ",
    alt: "FAQ",
  },
  {
    to: RouteNames.ContactSupport,
    icon: "/assets/member-icon.svg#id",
    label: "Contact Support",
    alt: "Contact Support",
  },
  {
    to: "https://discord.com/",
    icon: "/assets/discord-icon-1.svg#id",
    label: "Rejondre la communauté",
    alt: "Rejondre la communauté",
  },
  {
    to: RouteNames.Conditions,
    icon: "/assets/sheet-icon.svg#id",
    label: "Conditions",
    alt: "Conditions",
  },
];

interface MenuItemsProps {
  isOpen: boolean;
  onRequestClose: () => void;
}

function MenuItems({ isOpen = true, onRequestClose }: MenuItemsProps) {
  const { totalGlowave, fetchMembership, getPlanDisplayName } =
    useMembershipStore();
  const user = useUserStores((state) => state.user!);

  const [isShowSubscription, setIsShowSubscription] = useState(false);
  const [isOpenLogout, setIsOpenLogout] = useState(false);

  const navigate = useNavigate();

  // Lock scroll
  useLockScroll(isOpen || isShowSubscription);

  const currentNavigationLinks = useMemo(() => {
    switch (true) {
      case user.adminRole === "ADMIN":
        return MENU_ITEMS_SUPER_ADMIN;
      default:
        return MENU_ITEMS_USER;
    }
  }, [user.adminRole]);

  const visibleItems = user.adminRole
    ? MENU_ITEMS_ACCOUNT.filter((item) => item.label !== "Facturation")
    : MENU_ITEMS_ACCOUNT;

  const onLogout = () => {
    Logout();
    navigate(RouteNames.SignIn);
    onRequestClose();
  };

  useEffect(() => {
    if (!user.adminRole) {
      fetchMembership();
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-blackViolet">
      <div className="pb-[18px] pl-4 pt-12">
        <h3 className="text-2xl font-semibold text-white">Menu</h3>
      </div>

      <div className="border"></div>

      <div className="mb-16 p-4">
        {!user.adminRole && (
          <PackProgress
            packageName={getPlanDisplayName()}
            total={totalGlowave}
          />
        )}

        <div className={cn("pb-4", !user.adminRole && "pt-4")}>
          <h5 className="text-sm font-medium text-lavenderGray">Outils</h5>

          <div className="flex flex-col gap-2 pt-2">
            {currentNavigationLinks.map((item) => (
              <Choice
                key={item.to}
                icon={item.icon}
                title={item.label}
                desc={`Accédez à ${item.label}`}
                onClick={() => {
                  navigate(item.to);
                  onRequestClose();
                }}
              />
            ))}
          </div>
        </div>

        <div className="border"></div>

        <div className="py-4">
          <h5 className="text-sm font-medium text-lavenderGray">Compte</h5>

          <div className="flex flex-col gap-2 pt-2">
            {visibleItems.map((item) => (
              <ProfileChoice
                key={item.to}
                icon={item.icon}
                title={item.label}
                to={item.to}
                onClick={() => onRequestClose()}
              />
            ))}
          </div>
        </div>

        <div className="border"></div>

        <div className="py-4">
          <h5 className="text-sm font-medium text-lavenderGray">Support</h5>

          <div className="flex flex-col gap-2 pt-2">
            {MENU_ITEMS_SUPPORT.map((item) => (
              <ProfileChoice
                key={item.to}
                icon={item.icon}
                title={item.label}
                to={item.to}
                onClick={() => onRequestClose()}
              />
            ))}
          </div>
        </div>

        <CommonButton
          variant="quaternary"
          className="w-full"
          onClick={() => setIsOpenLogout(true)}
        >
          Se déconnecter
        </CommonButton>

        <div className="mt-[40px] flex-center">
          <img
            src="/assets/logo-glowave.svg"
            alt="logo-glowave"
            className="w-24"
          />
        </div>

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
    </div>
  );
}

export default MenuItems;
