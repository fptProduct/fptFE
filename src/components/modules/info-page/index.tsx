import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { detectIncognito } from "detect-incognito";

import AppIcon from "@/components/app/app-icon";
import { Spinner } from "@/components/common/loading";

import ArrowLeft from "@/assets/arrow-left.svg";
import Logo from "@/assets/Logo-1.svg";
import Picture from "@/assets/picture-icon.svg";
import { useCheckMobile } from "@/hooks/use-check-mobile";
import useHandleError from "@/hooks/use-handle-error";
import { bootPwaAndFcm } from "@/lib/pwa-boot";
import { cn } from "@/lib/utils";
import { AppActions } from "@/services/app/actions";
import { RouteNames } from "@/services/app/route-names";
import SvgIcon from "@/services/app/svg-icons";
import { GlowaveActions } from "@/services/glowave/actions";
import {
  Contact,
  SocialNetworkDetail,
  Tier,
  WidgetDetail,
} from "@/services/glowave/types";
import { MessageTopicActions } from "@/services/message-topic/actions";
import { SubscribeGlowaveRequest } from "@/services/message-topic/types";
import { useUserStores } from "@/services/user/stores";
import { getSocket } from "@/socket";
import { isMobileOrTabletSafari } from "@/utils/check-ios";
import { getColorScheme } from "@/utils/colorScheme";
import { deferredPrompt, isPWAInstalled } from "@/utils/pwaDetection";
import {
  updateIOSAppName,
  updateIOSIconOnly,
  updateManifestWithIcon,
} from "@/utils/updateManifest";

const ExchangePopup = lazy(
  () => import("../dashboard/create-glowave/_components/exchange-popup"),
);
const QrPopup = lazy(
  () => import("../dashboard/create-glowave/_components/qr-popup"),
);
const NotFoundPage = lazy(() => import("../not-found-page"));
const NotificationAdminPopup = lazy(
  () => import("@/components/app/notification-admin-popup"),
);
const PwaInstallButton = lazy(
  () => import("@/components/common/pwa-install-button"),
);
const NotificationPermissionPopup = lazy(
  () => import("./notification-permission-popup"),
);
const NotificationPopup = lazy(() => import("./notification-popup"));
const PwaNotificationRequestPopup = lazy(
  () => import("./pwa-notification-request-popup"),
);

export type BasicInfo = {
  _id: string;
  slug: string;
  avatar: string;
  name: string;
  bio: string;
};

// const currentPath = `${location.pathname}${location.search}${location.hash}`;

// Helper function to split social networks into balanced rows
const splitIntoRows = <T,>(items: T[], maxPerRow: number = 5): T[][] => {
  if (items.length <= maxPerRow) {
    return [items];
  }

  const rows: T[][] = [];
  let currentRow: T[] = [];

  for (let i = 0; i < items.length; i++) {
    currentRow.push(items[i]);

    // If current row is full or it's the last item, start a new row
    if (
      currentRow.length === maxPerRow ||
      (i === items.length - 1 && currentRow.length > 0)
    ) {
      rows.push(currentRow);
      currentRow = [];
    }
  }

  return rows;
};

type InfoPageContentProps = {
  initialData: {
    isBrowserPwaInstalled: boolean;
  };
};

const InfoPageContent = ({ initialData }: InfoPageContentProps) => {
  const handleError = useHandleError();
  const user = useUserStores((state) => state.user!);
  const isMobile = useCheckMobile();
  const [searchParams, setSearchParams] = useSearchParams();

  // const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);
  const [isExchangePopupOpen, setIsExchangePopupOpen] = useState(false);
  const [isExchangePopupAnimating, setIsExchangePopupAnimating] =
    useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isPopupAnimating, setIsPopupAnimating] = useState(false);
  const [isNotificationPopup, setIsNotificationPopup] = useState(false);
  const [isNotificationPopupAnimating, setIsNotificationPopupAnimating] =
    useState(false);
  const [
    isNotificationPermissionPopupOpen,
    setIsNotificationPermissionPopupOpen,
  ] = useState(false);
  const [isFirstNotificationRequest, setIsFirstNotificationRequest] =
    useState(false);

  const [fcmToken, setFcmToken] = useState<string | null>(null);
  const [, setFcmStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );

  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [basicInfo, setBasicInfo] = useState<BasicInfo>({
    _id: "",
    slug: "",
    avatar: "",
    name: "",
    bio: "",
  });
  const [socialNetworks, setSocialNetworks] = useState<SocialNetworkDetail[]>(
    [],
  );
  const [widgets, setWidgets] = useState<WidgetDetail[]>([]);
  const [selectedBgColor, setSelectedBgColor] = useState<string>("WHITE");
  const [selectedWidgetBgColor, setSelectedWidgetBgColor] =
    useState<string>("#479d9d");
  const [selectedIconColor, setSelectedIconColor] = useState<string>("#ffffff");
  const [preview, setPreview] = useState<string | null>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [showPwaPopup, setShowPwaPopup] = useState(false);
  const [logo, setLogo] = useState("");
  const [appName, setAppName] = useState("");
  const [isFollowing, setIsFollowing] = useState<boolean | undefined>(false);
  const [contact, setContact] = useState<Contact | null>(null);
  const [currentUserRole, setCurrentUserRole] = useState<string | undefined>(
    undefined,
  );
  const [ownerTeamTier, setOwnerTeamTier] = useState<Tier | undefined>(
    undefined,
  );

  // const [totalNotification, setTotalNotification] = useState(0);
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

  const [isLoadingFollow, setIsLoadingFollow] = useState(false);
  const [isDoneLoadPage, setIsDoneLoadPage] = useState(false);
  const [isBrowserPwaInstalled, setIsBrowserPwaInstalled] = useState(
    initialData.isBrowserPwaInstalled,
  );

  const isStandalone = isPWAInstalled();

  const appType = isStandalone ? "pwa" : "browser";

  const isIOS = () => {
    if (typeof window === "undefined") return false;
    return /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
  };

  // const handleNotification = (newCount: number) => {
  //   setTotalNotification(newCount);
  // };

  // const handleInstallClick = async () => {
  //   const deferredPrompt = (window as any).deferredPrompt;
  //   if (deferredPrompt) {
  //     deferredPrompt.prompt();
  //     const { outcome } = await deferredPrompt.userChoice;

  //     if (outcome === "accepted") {
  //       console.log("User accepted install prompt");
  //     } else {
  //       console.log("User dismissed install prompt");
  //     }

  //     (window as any).deferredPrompt = null;
  //   } else {
  //     alert(
  //       "PWA Not available for installation (maybe you have already installed it or your browser does not support it).",
  //     );
  //   }
  // };

  useEffect(() => {
    if (logo && appName && id) {
      if (!isIOS()) {
        updateManifestWithIcon(logo, appName, id);
      } else {
        updateIOSIconOnly(logo, appName);
        updateIOSAppName(appName);
      }
    }
  }, [logo, appName, id]);

  useEffect(() => {
    const share = searchParams.get("share") === "true";

    if (share) {
      onShareGlowave();
    }
  }, []);

  // Check notification permission on first PWA launch
  // useEffect(() => {
  //   const checkNotificationPermission = async () => {
  //     if (!isStandalone) {
  //       return;
  //     }

  //     if (isDoneLoadPage && id) {
  //       const storageKey = `notification_popup_shown_${id}`;
  //       const hasShownPopup = localStorage.getItem(storageKey) === "true";

  //       if (!hasShownPopup && !isFollowing) {
  //         setIsFirstNotificationRequest(true);
  //         setIsNotificationPermissionPopupOpen(true);
  //       }
  //     }
  //   };

  //   checkNotificationPermission();
  // }, [isStandalone, isFollowing, isDoneLoadPage, id]);

  // Cleanup localStorage when app is uninstalled or reinstalled
  useEffect(() => {
    if (id) {
      const storageKey = `notification_popup_shown_${id}`;
      const standaloneKey = `pwa_standalone_${id}`;
      const manifestKey = id ?? "default";
      const installedKey = `pwa_installed_${manifestKey}`;

      if (isStandalone) {
        const wasStandalone = localStorage.getItem(standaloneKey) === "true";
        // If app was not standalone before (just installed/reinstalled), cleanup
        if (!wasStandalone) {
          localStorage.removeItem(storageKey);
        }
        localStorage.setItem(standaloneKey, "true");
        localStorage.setItem(installedKey, "true");
      } else {
        const wasStandalone = localStorage.getItem(standaloneKey) === "true";
        // If app was standalone but now is not, cleanup notification state
        // But DON'T remove installedKey - app is still installed, user just accessing via browser
        if (wasStandalone) {
          localStorage.removeItem(storageKey);
          localStorage.removeItem(standaloneKey);
          // Keep installedKey - app is still installed, just not in standalone mode
        }
      }
    }
  }, [isStandalone, id]);

  useEffect(() => {
    if (!isStandalone && isMobile && !isBrowserPwaInstalled) {
      const timer = setTimeout(() => {
        setShowPwaPopup(true);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isStandalone, isMobile, isBrowserPwaInstalled]);

  useEffect(() => {
    // When running inside the standalone app we don't care about browser install state
    if (isStandalone) {
      setIsBrowserPwaInstalled(false);
      return;
    }

    if (!id) {
      setIsBrowserPwaInstalled(false);
      return;
    }

    const manifestKey = id ?? "default";
    const installedKey = `pwa_installed_${manifestKey}`;

    const checkInstallStatus = () => {
      const isInstalledInStorage =
        localStorage.getItem(installedKey) === "true";

      // deferredPrompt exists when app can be installed (not installed or was uninstalled)
      // If localStorage says installed but deferredPrompt exists (truthy),
      // it means app was uninstalled (browser allows reinstall)
      if (isInstalledInStorage && deferredPrompt) {
        // App was uninstalled, clear localStorage
        localStorage.removeItem(installedKey);
        localStorage.removeItem(`glowaveFollow_pwa_${manifestKey}`);
        localStorage.removeItem(`glowaveFollow_browser_${manifestKey}`);
        setIsBrowserPwaInstalled(false);
        return;
      }

      // If localStorage says installed and no deferredPrompt exists,
      // assume app is installed (if app was uninstalled, beforeinstallprompt event would fire)
      if (isInstalledInStorage) {
        setIsBrowserPwaInstalled(true);
      } else {
        // localStorage says not installed
        setIsBrowserPwaInstalled(false);
      }
    };

    // Check immediately
    checkInstallStatus();

    // Listen for appinstalled event to update state immediately
    const handleAppInstalled = () => {
      localStorage.setItem(installedKey, "true");
      setIsBrowserPwaInstalled(true);
    };

    // Also listen to custom event from android-pwa-install-button
    const handlePwaInstalled = () => {
      localStorage.setItem(installedKey, "true");
      setIsBrowserPwaInstalled(true);
    };

    // Listen for beforeinstallprompt to detect when app is uninstalled
    // If beforeinstallprompt fires and we have installedKey, app was uninstalled
    const handleBeforeInstallPrompt = () => {
      const isInstalledInStorage =
        localStorage.getItem(installedKey) === "true";
      // If app was marked as installed but beforeinstallprompt fires,
      // it means app was uninstalled (browser allows reinstall)
      if (isInstalledInStorage) {
        localStorage.removeItem(installedKey);
        localStorage.removeItem(`glowaveFollow_pwa_${manifestKey}`);
        localStorage.removeItem(`glowaveFollow_browser_${manifestKey}`);
        setIsBrowserPwaInstalled(false);
      }
    };

    // Listen for pwa-installable event (custom event from pwaDetection)
    // This event fires when deferredPrompt is set, meaning app can be installed
    const handlePwaInstallable = () => {
      // When pwa-installable fires, deferredPrompt is now available
      // Re-check install status to see if we need to clear localStorage
      checkInstallStatus();
    };

    window.addEventListener("appinstalled", handleAppInstalled);
    window.addEventListener("pwa-installed", handlePwaInstalled);
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("pwa-installable", handlePwaInstallable);

    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
      window.removeEventListener("pwa-installed", handlePwaInstalled);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
      window.removeEventListener("pwa-installable", handlePwaInstallable);
    };
  }, [id, isStandalone]);

  // Re-check install status when page is done loading
  useEffect(() => {
    if (isDoneLoadPage && !isStandalone && id) {
      // const manifestKey = id ?? "default";
      // const installedKey = `pwa_installed_${manifestKey}`;
      // const isInstalled = localStorage.getItem(installedKey) === "true";
      // setIsBrowserPwaInstalled(isInstalled);
    }
  }, [isDoneLoadPage, id, isStandalone]);

  useEffect(() => {
    const fetchGlowaveDetail = async () => {
      let dataRequest: string | undefined | null;
      const glowaveId = id as string;

      if (user) {
        dataRequest = undefined;
      } else {
        const getBootAndFcm = async () => {
          const isSafari = isMobileOrTabletSafari();
          const isBrowser = !isStandalone;
          if (isSafari && isBrowser) return undefined;

          const isFollowing = localStorage.getItem(
            `glowaveFollow_${appType}_${id}`,
          );
          const permission = Notification.permission;

          if (
            permission !== "granted" ||
            (isBrowser && isBrowserPwaInstalled) ||
            !isFollowing
          )
            return undefined;

          return await bootPwaAndFcm();
        };

        dataRequest = await getBootAndFcm();

        // if (dataRequest) {
        //   const storedToken = AppActions.getFcmTokenByGlowave(glowaveId);

        //   if (storedToken && storedToken !== dataRequest) {
        //     try {
        //       await GlowaveActions.UpdateFcmToken(
        //         glowaveId,
        //         storedToken,
        //         dataRequest,
        //       );
        //       AppActions.setFcmTokenByGlowave(glowaveId, dataRequest);
        //     } catch {
        //       // Continue with GetDetailGlowave even if update fails
        //     }
        //   } else if (!storedToken) {
        //     AppActions.setFcmTokenByGlowave(glowaveId, dataRequest);
        //   }
        // }
      }

      try {
        const res = await GlowaveActions.GetDetailGlowave(
          glowaveId,
          dataRequest,
          { incrementView: true },
        );

        const nextIsFollowing = res.payload.isFollowing;

        setBasicInfo({
          _id: res.payload._id,
          slug: res.payload.slug,
          avatar: res.payload.avatar,
          name: res.payload.name,
          bio: res.payload.bio,
        });
        setSocialNetworks(res.payload.socialNetworks);
        setWidgets(res.payload.widgets);
        setSelectedBgColor(res.payload.config.themeColor);
        setSelectedWidgetBgColor(res.payload.config.widgetColor);
        setSelectedIconColor(res.payload.config.logoColor);
        setPreview(res.payload.avatar);
        setLogo(res.payload.config.logo);
        setAppName(res.payload.config.name);
        setIsFollowing(nextIsFollowing);
        setContact(res.payload.contact);
        setCurrentUserRole(res.payload.currentUserRole);
        setOwnerTeamTier(res.payload.ownerTeamTier);

        const nextToken = nextIsFollowing ? dataRequest || null : null;

        setFcmToken(nextToken);
        AppActions.setFcmTokenByGlowave(glowaveId, nextToken || "");

        const checkNotificationPermission = async () => {
          if (!isStandalone) {
            return;
          }

          if (!nextIsFollowing) {
            setIsFirstNotificationRequest(true);
            setIsNotificationPermissionPopupOpen(true);
          }
        };

        checkNotificationPermission();
      } catch (error: any) {
        if (error.response?.status === 404 || error.response?.status === 400) {
          setStatus(error.response?.status);
        } else {
          handleError(error);
        }
      } finally {
        setIsDoneLoadPage(true);
      }
    };

    fetchGlowaveDetail();
  }, [id]);

  useEffect(() => {
    // const fetchUnreadNotification = async () => {
    //   try {
    //     const res = await UserActions.GetMe();
    //     setTotalNotification(res.payload.notificationUnreadCount);
    //   } catch (error) {
    //     handleError(error);
    //   }
    // };

    // if (user) {
    //   fetchUnreadNotification();
    // } else {
    //   setTotalNotification(0);
    // }

    const token = AppActions.getAccessToken();

    const socket = getSocket();

    if (!socket) {
      return;
    }

    socket.emit("subscribe", {
      token: token,
    });

    // socket.on("unread_notification", handleNotification);

    // return () => {
    //   socket.off("unread_notification", handleNotification);
    // };
  }, []);

  const {
    textMain,
    textLight,
    btnBg,
    avatarBg,
    btnLightBg,
    btnDarkBg,
    borderDark,
    isDarkBg,
  } = getColorScheme(selectedBgColor);

  const onShareGlowave = async () => {
    try {
      await GlowaveActions.ShareGlowave(id || "");
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.delete("share");
      setSearchParams(newSearchParams, { replace: true });
    } catch (error) {
      handleError(error);
    }
  };

  const openNotificationPopup = () => {
    setIsNotificationPopup(true);
    if (isMobile) {
      setTimeout(() => setIsNotificationPopupAnimating(true), 10);
    }
  };

  const openExchangePopup = () => {
    setIsExchangePopupOpen(true);
    if (isMobile) {
      setTimeout(() => setIsExchangePopupAnimating(true), 10);
    }
  };

  const onEdit = () => {
    const queryParams = new URLSearchParams({
      mode: "glowave",
      edit: "true",
      glowave_id: basicInfo._id,
    });

    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
    );
  };

  const handleSubscriptionLogic = useCallback(async () => {
    let token = fcmToken;
    try {
      if (!token) {
        token = await bootPwaAndFcm();

        if (token) {
          setFcmToken(token);
          setFcmStatus("success");
        } else {
          setFcmStatus("error");
        }

        if (!token) {
          toast.error(
            "Impossible d'activer les notifications pour le moment. Veuillez réessayer plus tard",
          );
          return;
        }
      }

      if (user) {
        const res = await GlowaveActions.FollowGlowave(id as string);
        setIsFollowing(res.payload.isFollowing);
      } else {
        const fcmToken = token;
        if (!fcmToken) {
          toast.error(
            "Impossible d'activer les notifications pour le moment. Veuillez réessayer plus tard",
          );
          return;
        }

        const dataRequest: SubscribeGlowaveRequest = {
          fcmToken: fcmToken,
          glowaveId: id as string,
        };

        if (isFollowing) {
          await MessageTopicActions.UnSubscribeGlowave(dataRequest);
          setIsFollowing(false);
        } else {
          if (Notification.permission === "default") {
            const permission = await Notification.requestPermission();
            if (permission === "granted") {
              await MessageTopicActions.SubscribeGlowave(dataRequest);
              setIsFollowing(true);
              setFcmToken(token);
              localStorage.setItem(`glowaveFollow_${appType}_${id}`, "true");
            }
          } else if (Notification.permission === "granted") {
            await MessageTopicActions.SubscribeGlowave(dataRequest);
            setFcmToken(token);
            setIsFollowing(true);
            localStorage.setItem(`glowaveFollow_${appType}_${id}`, "true");
          }
        }
        if (token) {
          AppActions.setFcmTokenByGlowave(id as string, token);
        }
      }
    } catch (error) {
      handleError(error);
    }
  }, [appType, fcmToken, handleError, id, isFollowing, user]);

  const handleDisableNotifications = async () => {
    try {
      if (user) {
        if (isFollowing) {
          const res = await GlowaveActions.FollowGlowave(id as string);
          setIsFollowing(res.payload.isFollowing);
          localStorage.setItem(`notification_popup_shown_${id}`, "true");
        }
      } else {
        if (fcmToken && isFollowing) {
          const dataRequest: SubscribeGlowaveRequest = {
            fcmToken: fcmToken,
            glowaveId: id as string,
          };
          await MessageTopicActions.UnSubscribeGlowave(dataRequest);
          setIsFollowing(false);
          localStorage.setItem(`notification_popup_shown_${id}`, "true");
          localStorage.removeItem(`glowaveFollow_${appType}_${id}`);
        }
      }
    } catch (error) {
      handleError(error);
    }
  };

  const onFollowing = useCallback(async () => {
    const isSafari = isMobileOrTabletSafari();

    if (!isSafari && !isStandalone) {
      try {
        const result = await detectIncognito();
        if (result.isPrivate) {
          toast.error(
            "Les notifications ne sont pas prises en charge en mode navigation privée. Veuillez utiliser le mode de navigation normal",
          );
          return;
        }
      } catch (error) {
        console.warn("detectIncognito check failed:", error);
        return;
      }
    }

    if (isSafari && !isStandalone) {
      toast.error(
        "Pour recevoir des notifications, veuillez installer l'application",
      );
      return;
    }

    // If permission is denied, show instructions popup
    if (Notification.permission === "denied") {
      setIsFirstNotificationRequest(false);
      setIsNotificationPermissionPopupOpen(true);
      return;
    }

    setIsLoadingFollow(true);

    await handleSubscriptionLogic();
    setIsLoadingFollow(false);
  }, [handleSubscriptionLogic, isStandalone]);

  const onClickWidget = async (widgetId: string) => {
    try {
      await GlowaveActions.ClickWidget(id as string, widgetId);
    } catch (error) {
      handleError(error);
    }
  };

  const onInstall = async () => {
    // Only handle install button on browser, not in app (button is hidden in app)
    // If beforeinstallprompt exists, app is not installed or was uninstalled
    if (deferredPrompt) {
      // App is not installed, proceed with installation
      setShowPwaPopup(true);
      // Hidden: POST download statistics (iOS - click download app on public page)
      // if (isMobileOrTabletSafari()) {
      //   try {
      //     await GlowaveActions.OnInstallation(id as string);
      //   } catch (error) {
      //     handleError(error);
      //   }
      // }
      return;
    }

    // No prompt available - check localStorage
    const manifestKey = id ?? "default";
    const installedKey = `pwa_installed_${manifestKey}`;
    const isInstalled = localStorage.getItem(installedKey) === "true";

    if (isInstalled) {
      // App is already installed, button is hidden, no need to show popup
      return;
    }

    setShowPwaPopup(true);

    // Hidden: POST download statistics (iOS - click download app on public page)
    // if (isMobileOrTabletSafari()) {
    //   try {
    //     await GlowaveActions.OnInstallation(id as string);
    //   } catch (error) {
    //     handleError(error);
    //   }
    // }
  };

  const buttonFollowRender = useCallback(() => {
    const isBrowser = !isStandalone;
    if (isBrowser && isBrowserPwaInstalled) return null;
    if (!isFollowing && isDoneLoadPage) {
      return (
        <button
          className={cn(
            "flex h-[44px] items-center justify-center gap-2 rounded-[14px]",
            btnBg,
            textMain,
            isLoadingFollow && "pointer-events-none opacity-50",
          )}
          onClick={onFollowing}
        >
          {isLoadingFollow && <Spinner className={cn(textMain)} />}

          <div>
            <AppIcon src="/assets/bell-icon.svg#id" width={18} height={18} />
          </div>

          <p className={cn("text-sm font-medium", textMain)}>
            Activer les notifications
          </p>
        </button>
      );
    }

    return null;
  }, [
    btnBg,
    isBrowserPwaInstalled,
    isDoneLoadPage,
    isFollowing,
    isLoadingFollow,
    isStandalone,
    onFollowing,
    textMain,
  ]);

  if (status === 404 || status === 400) {
    return (
      <Suspense fallback={null}>
        <NotFoundPage />
      </Suspense>
    );
  }

  const downloadVcf = () => {
    const vcfContent =
      "BEGIN:VCARD\r\n" +
      "VERSION:3.0\r\n" +
      `N:${contact?.lastName ?? ""};${contact?.firstName ?? ""};;;\r\n` +
      `FN:${contact?.firstName ?? ""} ${contact?.lastName ?? ""}\r\n` +
      `TEL;TYPE=CELL:${contact?.phoneNumber ?? ""}\r\n` +
      `EMAIL:${contact?.email ?? ""}\r\n` +
      "END:VCARD\r\n";

    const blob = new Blob([vcfContent], { type: "text/vcard" });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "contact.vcf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{ backgroundColor: selectedBgColor }}
    >
      {/* <div style={{ padding: 50, background: "brown" }}>
        <p>isBrowserPwaInstalled: {isBrowserPwaInstalled.toString()}</p>
        <p>isStandalone: {isStandalone.toString()}</p>
        <p>isIOS: {isIOS().toString()}</p>
        <p>isMobile: {isMobile.toString()}</p>
        <p>isMobileOrTabletSafari: {isMobileOrTabletSafari().toString()}</p>
        <p>isPWAInstalled: {isPWAInstalled().toString()}</p>
        <p>isPWAInstalled: {isPWAInstalled().toString()}</p>
        <p style={{ wordBreak: "break-all" }}>fcmToken: {fcmToken}</p>
      </div> */}
      {/* <div style={{ height: "200px", background: "blue" }}>
        <PwaBootstrap topic={id} />
      </div> */}

      {/* Header */}
      {user && currentUserRole && currentUserRole !== "USER" && (
        <div
          className={cn(
            "sticky top-0 z-50 flex w-full flex-shrink-0 items-center justify-between px-[15px] py-5",
            btnDarkBg,
          )}
        >
          <p
            className="flex cursor-pointer items-center gap-2 text-sm font-medium text-white"
            onClick={() => navigate(RouteNames.DashBoard)}
          >
            <img src={Logo} alt="logo" className="size-[18px]" />
            Voici votre GloWave Profile.
          </p>

          {currentUserRole && currentUserRole !== "USER" && (
            <button onClick={onEdit} className="flex items-center gap-2">
              <img
                src={ArrowLeft}
                alt="back"
                className="size-[14px] rotate-180"
              />
              <p className="text-sm font-medium text-lavenderGray">Modifier</p>
            </button>
          )}
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto max-w-[436px] flex-1 overflow-y-auto px-3 py-[28px] scrollbar-hide sm:px-0">
        <div
          className={cn("flex w-full items-start justify-between", textMain)}
        >
          <div className="relative">
            <button
              className={cn(
                "size-8 rounded-full border flex-center",
                btnBg,
                borderDark,
                isNotificationPopup && "pointer-events-none",
              )}
              onClick={openNotificationPopup}
            >
              <AppIcon src="/assets/bell-icon.svg#id" width={12} height={16} />
            </button>

            {/* {totalNotification > 0 && (
                <div
                  className={cn(
                    "absolute -right-[4px] -top-[4px] flex size-3 items-center justify-center rounded-full bg-crimsonBloom text-[10px] text-white",
                    totalNotification > 9 && "-right-1 -top-[7px] size-4",
                  )}
                >
                  {totalNotification > 9 ? "9+" : totalNotification}
                </div>
              )} */}

            {/* Notification Popup - Desktop centered, Mobile bottom sheet */}
            {isNotificationPopup && !isMobile && (
              <div className="absolute inset-0 left-0 top-[30px] z-20 mx-auto flex h-[515px] w-[276px] items-center justify-center">
                <Suspense fallback={null}>
                  <NotificationPopup
                    id={id || ""}
                    onClose={() => setIsNotificationPopup(false)}
                    onOpenPopup={(title, description, content) => {
                      setPopupData({
                        isOpen: true,
                        title,
                        description,
                        content,
                      });
                      setIsNotificationPopup(false);
                    }}
                    onDisableNotifications={handleDisableNotifications}
                    isFollowing={isFollowing}
                  />
                </Suspense>
              </div>
            )}

            {/* Notification Popup - Mobile Bottom Sheet */}
            {isNotificationPopup && isMobile && (
              <>
                <div
                  className={cn(
                    "fixed inset-0 z-40 bg-black/50 transition-opacity duration-300",
                    isNotificationPopupAnimating ? "opacity-100" : "opacity-0",
                  )}
                  onClick={() => {
                    setIsNotificationPopupAnimating(false);
                    setTimeout(() => {
                      setIsNotificationPopup(false);
                      setIsNotificationPopupAnimating(false);
                    }, 300);
                  }}
                />
                <div
                  className={cn(
                    "background-calendar filter-blur fixed bottom-0 left-0 right-0 z-50 flex max-h-[90vh] flex-col rounded-t-2xl transition-transform duration-300 ease-out",
                    isNotificationPopupAnimating
                      ? "translate-y-0"
                      : "translate-y-full",
                  )}
                >
                  <Suspense fallback={null}>
                    <NotificationPopup
                      id={id || ""}
                      onClose={() => {
                        setIsNotificationPopupAnimating(false);
                        setTimeout(() => {
                          setIsNotificationPopup(false);
                          setIsNotificationPopupAnimating(false);
                        }, 300);
                      }}
                      onOpenPopup={(title, description, content) => {
                        setPopupData({
                          isOpen: true,
                          title,
                          description,
                          content,
                        });
                        setIsNotificationPopupAnimating(false);
                        setTimeout(() => {
                          setIsNotificationPopup(false);
                          setIsNotificationPopupAnimating(false);
                        }, 300);
                      }}
                      onDisableNotifications={handleDisableNotifications}
                      isFollowing={isFollowing}
                      className="h-full w-full !max-w-none !rounded-b-none !rounded-t-2xl !bg-transparent !filter-none"
                    />
                  </Suspense>
                </div>
              </>
            )}
          </div>
          {/* App Icon */}
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex size-20 items-center justify-center rounded-full",
                textLight,
                avatarBg,
              )}
            >
              {preview ? (
                <img
                  src={preview}
                  alt="appIcon"
                  className="size-full rounded-full object-cover"
                  fetchPriority="high"
                />
              ) : (
                <SvgIcon
                  url={Picture}
                  width="32px"
                  height="32px"
                  alt="appIcon"
                  className="size-8"
                />
              )}
            </div>

            {/* App Title */}
            <h2
              className={cn(
                "mt-3 max-w-[200px] break-words text-center text-lg font-semibold",
                textMain,
              )}
            >
              {basicInfo.name}
            </h2>
            <p
              className={cn(
                "mt-1 max-w-[200px] break-words text-center text-sm font-medium",
                textLight,
              )}
            >
              {basicInfo.bio}
            </p>

            {socialNetworks && socialNetworks.length > 0 && (
              <div
                className={cn(
                  "mt-3 flex flex-col items-center justify-center gap-[10px] text-sm",
                  textLight,
                )}
              >
                {splitIntoRows(
                  socialNetworks.filter((item) => item.icon),
                  5,
                ).map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="flex items-center justify-center gap-[10px]"
                  >
                    {row.map((item) => (
                      <a
                        href={item.value}
                        target="_blank"
                        key={item.icon?._id || item.icon?.name || item.value}
                      >
                        <SvgIcon
                          url={item.icon?.image || ""}
                          alt={item.icon?.name || ""}
                          className="size-5"
                        />
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              className={cn(
                "size-8 rounded-full border flex-center",
                btnBg,
                borderDark,
                isPopupOpen && "pointer-events-none",
              )}
              onClick={() => {
                setIsPopupOpen(true);
                if (isMobile) {
                  setTimeout(() => setIsPopupAnimating(true), 10);
                }
              }}
            >
              <AppIcon src="/assets/share-icon.svg#id" width={12} height={16} />
            </button>

            {isPopupOpen && !isMobile && (
              <div className="background-calendar filter-blur absolute right-0 top-[30px] z-20 mx-auto flex h-[551px] w-[276px] rounded-2xl">
                <Suspense fallback={null}>
                  <QrPopup
                    onClose={() => setIsPopupOpen(false)}
                    className="h-full w-full !bg-transparent"
                    id={basicInfo._id}
                  />
                </Suspense>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex w-full flex-col space-y-3">
          {/* Install */}
          {!isStandalone && !isBrowserPwaInstalled && (
            <button
              className={cn(
                "flex h-[44px] items-center justify-center gap-2 rounded-[14px]",
                btnBg,
                textMain,
              )}
              onClick={onInstall}
            >
              <AppIcon
                src="/assets/download-icon.svg#id"
                width={18}
                height={18}
              />
              <p className={cn("text-sm font-medium", textMain)}>
                Installer l'application
              </p>
            </button>
          )}

          <Suspense fallback={null}>
            <PwaInstallButton
              isOpen={showPwaPopup}
              onClose={() => setShowPwaPopup(false)}
              name={basicInfo.name}
              avatarPwa={logo}
              appName={appName}
              onAlreadyInstalled={() => {
                setShowPwaPopup(false);
              }}
            />
          </Suspense>

          {/* Follow */}
          {buttonFollowRender()}
        </div>

        {/* Contact and Exchange Buttons */}
        <div className="mt-[22px] flex gap-3">
          <button
            className={cn(
              "flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
              btnLightBg,
              textMain,
              (contact?.isPublished === false ||
                !contact ||
                (!contact.firstName &&
                  !contact.lastName &&
                  !contact.phoneNumber &&
                  !contact.email)) &&
                "opacity-50",
            )}
            onClick={downloadVcf}
            disabled={
              contact?.isPublished === false ||
              !contact ||
              (!contact.firstName &&
                !contact.lastName &&
                !contact.phoneNumber &&
                !contact.email)
            }
          >
            <AppIcon src="/assets/contact-icon.svg#id" width={18} height={18} />
            Contact
          </button>

          <button
            className={cn(
              "flex h-[44px] flex-1 items-center justify-center gap-2 rounded-[14px] text-sm font-medium",
              btnLightBg,
              textMain,
              ownerTeamTier == "FREE" && "opacity-50",
            )}
            onClick={openExchangePopup}
            disabled={ownerTeamTier == "FREE"}
          >
            <AppIcon
              src="/assets/exchange-icon.svg#id"
              width={18}
              height={18}
            />
            Échange
          </button>

          {/* {isContactPopupOpen && (
              <div className="absolute inset-0 top-[110px] z-20 mx-auto flex h-max w-[276px] items-center justify-center sm:top-[100px]">
                <ContactPopup
                  onClose={() => setIsContactPopupOpen(false)}
                  contactData={{
                    firstName: contact?.firstName ?? "",
                    lastName: contact?.lastName ?? "",
                    phoneNumber: contact?.phoneNumber ?? "",
                    email: contact?.email ?? "",
                  }}
                />
              </div>
            )} */}

          {/* Exchange Popup - Desktop centered, Mobile bottom sheet */}
          {isExchangePopupOpen && !isMobile && (
            <div className="absolute inset-0 top-[110px] z-20 mx-auto flex h-[585px] w-[276px] items-center justify-center sm:top-[100px]">
              <Suspense fallback={null}>
                <ExchangePopup onClose={() => setIsExchangePopupOpen(false)} />
              </Suspense>
            </div>
          )}

          {/* Exchange Popup - Mobile Bottom Sheet */}
          {isExchangePopupOpen && isMobile && (
            <>
              <div
                className={cn(
                  "fixed inset-0 z-40 bg-black/50 transition-opacity duration-300",
                  isExchangePopupAnimating ? "opacity-100" : "opacity-0",
                )}
                onClick={() => {
                  setIsExchangePopupAnimating(false);
                  setTimeout(() => {
                    setIsExchangePopupOpen(false);
                    setIsExchangePopupAnimating(false);
                  }, 300);
                }}
              />
              <div
                className={cn(
                  "background-calendar filter-blur fixed bottom-0 left-0 right-0 z-50 flex max-h-[90vh] flex-col rounded-t-2xl transition-transform duration-300 ease-out",
                  isExchangePopupAnimating
                    ? "translate-y-0"
                    : "translate-y-full",
                )}
              >
                <Suspense fallback={null}>
                  <ExchangePopup
                    onClose={() => {
                      setIsExchangePopupAnimating(false);
                      setTimeout(() => {
                        setIsExchangePopupOpen(false);
                        setIsExchangePopupAnimating(false);
                      }, 300);
                    }}
                    className="h-full w-full !max-w-none !rounded-b-none !rounded-t-2xl !bg-transparent !filter-none"
                  />
                </Suspense>
              </div>
            </>
          )}
        </div>

        {isNotificationPermissionPopupOpen && (
          <div
            className={cn(
              "fixed inset-0 z-50 flex bg-black/50 pb-10",
              isFirstNotificationRequest ? "items-end" : "items-center",
            )}
          >
            {isFirstNotificationRequest ? (
              <Suspense fallback={null}>
                <PwaNotificationRequestPopup
                  onClose={() => {
                    setIsNotificationPermissionPopupOpen(false);
                    setIsFirstNotificationRequest(false);
                    if (id) {
                      localStorage.setItem(
                        `notification_popup_shown_${id}`,
                        "true",
                      );
                    }
                  }}
                  onPermissionGranted={async () => {
                    if (id) {
                      localStorage.setItem(
                        `notification_popup_shown_${id}`,
                        "true",
                      );
                    }
                    await handleSubscriptionLogic();
                  }}
                />
              </Suspense>
            ) : (
              <Suspense fallback={null}>
                <NotificationPermissionPopup
                  onClose={() => setIsNotificationPermissionPopupOpen(false)}
                />
              </Suspense>
            )}
          </div>
        )}

        <Suspense fallback={null}>
          <NotificationAdminPopup
            isOpen={popupData.isOpen}
            title={popupData.title}
            description={popupData.description}
            content={popupData.content || ""}
            onClose={() => {
              setPopupData({
                isOpen: false,
                title: "",
                description: "",
                content: "",
              });
            }}
          />
        </Suspense>

        {/* Mobile Share Bottom Sheet */}
        {isPopupOpen && isMobile && (
          <>
            <div
              className={cn(
                "fixed inset-0 z-40 bg-black/50 transition-opacity duration-300",
                isPopupAnimating ? "opacity-100" : "opacity-0",
              )}
              onClick={() => {
                setIsPopupAnimating(false);
                setTimeout(() => {
                  setIsPopupOpen(false);
                  setIsPopupAnimating(false);
                }, 300);
              }}
            />
            <div
              className={cn(
                "background-calendar filter-blur fixed bottom-0 left-0 right-0 z-50 mx-auto flex h-[551px] flex-col rounded-t-2xl transition-transform duration-300 ease-out",
                isPopupAnimating ? "translate-y-0" : "translate-y-full",
              )}
            >
              <Suspense fallback={null}>
                <QrPopup
                  onClose={() => {
                    setIsPopupAnimating(false);
                    setTimeout(() => {
                      setIsPopupOpen(false);
                      setIsPopupAnimating(false);
                    }, 300);
                  }}
                  className="h-full w-full !bg-transparent"
                  id={basicInfo._id}
                />
              </Suspense>
            </div>
          </>
        )}

        {/* widgets */}

        <div className="mt-[22px] flex w-full flex-col gap-3">
          {[...widgets]
            .filter((widget) => widget.icon)
            .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
            .map((widget, idx) => {
              const isTelephone =
                widget.icon?.name === "Telephone" ||
                widget.icon?.name === "WhatsApp";
              const isEmail = widget.icon?.name === "Mail";

              let href = widget.value;
              if (isTelephone && !widget.value.startsWith("tel:")) {
                href = `tel:${widget.value}`;
              } else if (isEmail && !widget.value.startsWith("mailto:")) {
                href = `mailto:${widget.value}`;
              }

              return (
                <a
                  href={href}
                  target={isTelephone || isEmail ? undefined : "_blank"}
                  key={idx}
                  className={cn(
                    "relative flex h-[58px] items-center rounded-[18px] border py-[17px] pl-[34px] pr-[10px] text-white",
                    isDarkBg ? "border-[#FFFFFF1A]" : "border-darkTranslucen",
                  )}
                  style={{
                    backgroundColor: selectedWidgetBgColor,
                    color: selectedIconColor,
                  }}
                  onClick={() => onClickWidget(widget._id)}
                >
                  <SvgIcon
                    url={widget.icon?.image || ""}
                    width="24"
                    height="24"
                    className="absolute left-4 top-1/2 -translate-y-1/2"
                  />
                  <span
                    className={cn(
                      "line-clamp-2 flex-1 break-words pl-3 pr-[26px] text-center text-sm font-medium",
                    )}
                  >
                    {widget.name}
                  </span>
                </a>
              );
            })}
        </div>
      </div>

      <a href="http://www.glowave.app/" className="mb-3 flex-center lg:hidden">
        {textMain === "text-black" ? (
          <img
            src="/assets/logo-glowave-black.svg"
            alt="logo-glowave-black"
            className="w-16"
          />
        ) : (
          <img
            src="/assets/logo-glowave.svg"
            alt="logo-glowave"
            className="w-16"
          />
        )}
      </a>
    </div>
  );
};

function getInitialPwaInstalled(id: string | undefined): boolean {
  try {
    const manifestKey = id ?? "default";
    const installedKey = `pwa_installed_${manifestKey}`;
    const isInstalledInStorage = localStorage.getItem(installedKey) === "true";
    if (isInstalledInStorage && deferredPrompt) return false;
    return isInstalledInStorage;
  } catch {
    return false;
  }
}

const InfoPage = () => {
  const { id } = useParams<{ id: string }>();
  const initialData = useMemo<InfoPageContentProps["initialData"]>(
    () => ({ isBrowserPwaInstalled: getInitialPwaInstalled(id) }),
    [id],
  );
  return <InfoPageContent initialData={initialData} />;
};

export default InfoPage;
