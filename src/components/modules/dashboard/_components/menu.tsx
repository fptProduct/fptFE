import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import Choice from "@/components/app/popup-gen-me/components/choice";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";
import CommonLogout from "@/components/common/common-logout";
import LimitPopup from "@/components/common/limit-popup";

import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { APP_VERSION } from "@/services/app/constants";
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
    label: "Suivie de commande",
    alt: "Suivie de commande",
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
    to: "https://www.glowave.app/support",
    icon: "/assets/faq-icon.svg#id",
    label: "FAQ",
    alt: "FAQ",
  },
  {
    to: "https://www.glowave.app/support",
    icon: "/assets/member-icon.svg#id",
    label: "Contact Support",
    alt: "Contact Support",
  },
  // {
  //   to: "https://www.glowave.app/politique-de-confidentialite",
  //   icon: "/assets/discord-icon-1.svg#id",
  //   label: "Lien Politique de confidentialité",
  //   alt: "Rejondre la communauté",
  // },
  // {
  //   to: "https://www.glowave.app/conditions-generales-utilisation",
  //   icon: "/assets/sheet-icon.svg#id",
  //   label: "Lien Conditions générales de GloWave (utilisation)",
  //   alt: "Conditions",
  // },
];

interface MenuItemsProps {
  isOpen: boolean;
  onRequestClose: () => void;
}

function MenuItems({ isOpen = true, onRequestClose }: MenuItemsProps) {
  const { totalGlowave, fetchMembership, getPlanDisplayName, tier } =
    useMembershipStore();
  const user = useUserStores((state) => state.user!);

  const [isShowSubscription, setIsShowSubscription] = useState(false);
  const [isOpenLogout, setIsOpenLogout] = useState(false);
  const [isProspectsLimitPopupOpen, setIsProspectsLimitPopupOpen] =
    useState(false);
  const [isStatisticsLimitPopupOpen, setIsStatisticsLimitPopupOpen] =
    useState(false);
  const [isMembersLimitPopupOpen, setIsMembersLimitPopupOpen] = useState(false);

  const navigate = useNavigate();

  // Lock scroll
  useLockScroll(
    isOpen ||
      isShowSubscription ||
      isProspectsLimitPopupOpen ||
      isStatisticsLimitPopupOpen ||
      isMembersLimitPopupOpen,
  );

  const currentNavigationLinks = useMemo(() => {
    switch (true) {
      case user.adminRole === "ADMIN":
        return MENU_ITEMS_SUPER_ADMIN;
      default:
        return MENU_ITEMS_USER;
    }
  }, [user.adminRole]);

  const visibleItems = user.adminRole
    ? MENU_ITEMS_ACCOUNT.filter(
        (item) =>
          item.label !== "Facturation" &&
          item.label !== "Suivie de commande" &&
          item.label !== "Notifications",
      )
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
                  const isUserNavigation =
                    !user.adminRole && user.userType !== "R";

                  if (
                    tier === "FREE" &&
                    isUserNavigation &&
                    item.to === RouteNames.Prospects
                  ) {
                    setIsProspectsLimitPopupOpen(true);
                    return;
                  }

                  if (
                    tier === "FREE" &&
                    isUserNavigation &&
                    item.to === RouteNames.Statistiques
                  ) {
                    setIsStatisticsLimitPopupOpen(true);
                    return;
                  }

                  if (
                    (tier === "FREE" || tier === "BASIC") &&
                    item.to === RouteNames.Membres
                  ) {
                    setIsMembersLimitPopupOpen(true);
                    return;
                  }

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
            {MENU_ITEMS_SUPPORT.map((item) =>
              item.to.startsWith("http") ? (
                <a
                  key={item.to + item.label}
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full cursor-pointer items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center justify-center text-lavenderGray">
                      <AppIcon src={item.icon} width={18} height={18} />
                    </div>
                    <p className="text-base font-medium text-white">
                      {item.label}
                    </p>
                  </div>
                  <div>
                    <AppIcon
                      src="/assets/chevron-icon.svg#id"
                      width={7}
                      height={14}
                    />
                  </div>
                </a>
              ) : (
                <ProfileChoice
                  key={item.to}
                  icon={item.icon}
                  title={item.label}
                  to={item.to}
                  onClick={() => onRequestClose()}
                />
              ),
            )}
          </div>
        </div>

        <CommonButton
          variant="quaternary"
          className="w-full"
          onClick={() => setIsOpenLogout(true)}
        >
          Se déconnecter
        </CommonButton>

        <div className="mt-[40px] flex flex-col items-center gap-1">
          <img
            src="/assets/logo-glowave.svg"
            alt="logo-glowave"
            className="w-24"
          />
          <span
            className="font-medium"
            style={{ color: "#9d96b0", fontSize: "11px" }}
          >
            {APP_VERSION}
          </span>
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
      <CommonLogout
        isOpenLogout={isOpenLogout}
        setIsOpenLogout={setIsOpenLogout}
        onLogout={onLogout}
      />

      <LimitPopup
        isOpen={isProspectsLimitPopupOpen}
        onClose={() => setIsProspectsLimitPopupOpen(false)}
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
        isOpen={isStatisticsLimitPopupOpen}
        onClose={() => setIsStatisticsLimitPopupOpen(false)}
      >
        <div>
          <p>
            Les statistiques sont disponibles à partir de la formule supérieure.
          </p>
          <p>Évoluez et suivez l'impact de vos GloWave en temps réel.</p>
        </div>
      </LimitPopup>

      <LimitPopup
        isOpen={isMembersLimitPopupOpen}
        onClose={() => setIsMembersLimitPopupOpen(false)}
      >
        <div>
          <p>Cette fonctionnalité est réservée à l'offre Business.</p>
          <p>
            Évoluez vers Business et structurez vos équipes en toute simplicité.
          </p>
        </div>
      </LimitPopup>
    </div>
  );
}

export default MenuItems;
