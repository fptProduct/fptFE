import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import { SocialNetworksIcon } from "@/components/app/popup-gen-me";
import CommonButton from "@/components/common/button";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";
import PopupActionConfirm from "@/components/common/popup-action-confirm";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import ButtonNavigate from "@/components/modules/dashboard/_components/button-navigate";

import Pen from "@/assets/pen-icon.svg";
import Share from "@/assets/share.svg";
import useCheckAdmin from "@/hooks/use-check-admin";
import useHandleError from "@/hooks/use-handle-error";
import useLimitCreateGlowave from "@/hooks/use-limit-create-glowave";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { WidgetStatistics } from "@/services/dashboard/types";
import { GlowaveActions } from "@/services/glowave/actions";
import {
  CreateGlowaveRequest,
  CreateGlowaveTemplatesRequest,
  type Widgets,
} from "@/services/glowave/types";
import { useMembershipStore } from "@/services/membership/stores";
import { StatisticsActions } from "@/services/statistics/actions";
import { UploadActions } from "@/services/upload-image/actions";
import { syncWidgetsIsLocked } from "@/utils/sync-widgets-is-locked";

import NotFoundPage from "../../not-found-page";
import ButtonAction from "../_components/button-action";
import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import ButtonNavbarMobile from "./_components/button-navbar-mobile";
import ContactPage from "./_components/contact";
import DesignPage from "./_components/design";
import GlowaveType from "./_components/glowave-type";
import IphoneLayout from "./_components/iphone-layout";
import OptionsPopup from "./_components/options-popup";
import PreviewLayout from "./_components/preview-layout";
import Profil from "./_components/profil";
import QrPopup from "./_components/qr-popup";
import { type WidgetItem } from "./_components/types";
import WidgetPage from "./_components/widget";

type TabType = "profil" | "design" | "widgets" | "contact";

const tabs = [
  {
    id: "profil" as TabType,
    label: "Profil",
    icon: "/assets/sheet-icon.svg#id",
  },
  {
    id: "design" as TabType,
    label: "Design",
    icon: "/assets/design-icon.svg",
  },
  {
    id: "widgets" as TabType,
    label: "Widgets",
    icon: "/assets/widget.svg#id",
  },
  {
    id: "contact" as TabType,
    label: "Contact",
    icon: "/assets/contact-icon.svg#id",
  },
];

export type ContactType = {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  email?: string;
};

const LOGO_DEFAULT = import.meta.env.VITE_LOGO_PWA_DEFAULT;

const CreateGlowave = () => {
  const handleError = useHandleError();
  const isAdminMode = useCheckAdmin();
  const { tier, setGlowaves, usedGlowave, totalGlowave } = useMembershipStore();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [contactEnabled, setContactEnabled] = useState<boolean>(false);
  const [appName, setAppName] = useState<string>("GloWave");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isUploadingAvatar, setIsUploadingAvatar] = useState<boolean>(false);
  const [isUploadingPWA, setIsUploadingPWA] = useState<boolean>(false);
  const [isEditingModelName, setIsEditingModelName] = useState<boolean>(false);
  const [modelName, setModelName] = useState<string>(location.state?.modelName);
  const [showPreview, setShowPreview] = useState(false);
  const [glowaveIdFormat, setGlowaveIdFormat] = useState("");
  const [status, setStatus] = useState<number | null>(null);
  const [createdGlowaveId, setCreatedGlowaveId] = useState<string>("");

  // glowave id
  const id = searchParams.get("glowave_id") || "";

  // glowave template id
  const glowaveTemplateId =
    searchParams.get("glowave_template_id") || undefined;

  // data glowave
  const dataGlowave = location.state?.dataGlowave;

  // mode use
  const isUseTemplate = searchParams.get("use_template") === "true";

  useLockScroll(showPreview);

  // Lock states for model
  const [lockStates, setLockStates] = useState({
    avatar: false,
    name: false,
    bio: false,
    socialNetworks: false,
    // Design fields - separate lock states
    designColor: false,
    designTitle: false,
    designPreview: false,
    widgets: false,
    contact: false,
  });

  const [selectedBgColor, setSelectedBgColor] = useState<string>("WHITE");

  const [selectedWidgetBgColor, setSelectedWidgetBgColor] =
    useState<string>("#479d9d");

  const [selectedIconColor, setSelectedIconColor] = useState<string>("#ffffff");

  const [showOptionsPopup, setShowOptionsPopup] = useState(false);

  const { isCollapsed, setIsCollapsed } = useDashboard();

  const [activeTab, setActiveTab] = useState<TabType>("profil");
  const tabRefs = useRef<{ [key in TabType]?: HTMLButtonElement | null }>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [previewPwa, setPreviewPwa] = useState(LOGO_DEFAULT);
  const [preview, setPreview] = useState<string | undefined>(undefined);
  const [formValues, setFormValues] = useState<{ name: string; bio?: string }>({
    name: "",
    bio: undefined,
  });

  const [showQrPopup, setShowQrPopup] = useState(false);
  const [selectedSocialNetworks, setSelectedSocialNetworks] = useState<
    {
      icon: string;
      name: string;
      image: string;
      url: string;
    }[]
  >([]);

  const [widgetStatsMap, setWidgetStatsMap] = useState<
    Map<string, Omit<WidgetStatistics, "data">>
  >(new Map());

  const [contact, setContact] = useState<ContactType>({
    firstName: undefined,
    lastName: undefined,
    phoneNumber: undefined,
    email: undefined,
  });

  const [isPublishedGlowave, setIsPublishedGlowave] = useState<boolean>(false);

  const navigate = useNavigate();
  const [widgets, setSavedWidgets] = useState<WidgetItem[]>([]);

  const profileMode =
    (searchParams.get("mode") as "glowave" | "model") || "glowave";

  const isEditMode = searchParams.get("edit") === "true";

  const isLimitGlowave = usedGlowave >= totalGlowave;

  const isLimitCreateGlowave = useLimitCreateGlowave();

  const checkIsPublishedGlowave = (isPublished: boolean) => {
    if (isPublishedGlowave && isPublished) {
      return true;
    }
    if (isPublishedGlowave && !isPublished) {
      return false;
    }
    if (!isPublishedGlowave && !isPublished) {
      return false;
    }
    if (!isPublishedGlowave && isPublished && !isLimitGlowave) {
      return true;
    }
    if (!isPublishedGlowave && isPublished && isLimitGlowave) {
      return false;
    }
    return false;
  };

  // Fetch glowave details when editing
  useEffect(() => {
    if (profileMode === "glowave" && isEditMode && id) {
      const fetchGlowaveDetails = async () => {
        try {
          const res = await GlowaveActions.GetDetailGlowave(id);
          const glowaveData = res.payload;

          // profil
          setFormValues({
            name: glowaveData.name,
            bio: glowaveData.bio,
          });

          // avatar
          setPreview(glowaveData.avatar || undefined);

          // design/config
          if (glowaveData.config) {
            setAppName(glowaveData.config.name || "GloWave");
            setSelectedBgColor(
              glowaveData.config.themeColor || selectedBgColor,
            );
            setSelectedWidgetBgColor(
              glowaveData.config.widgetColor || selectedWidgetBgColor,
            );
            setSelectedIconColor(
              glowaveData.config.logoColor || selectedIconColor,
            );
            setPreviewPwa(glowaveData.config.logo);
          }

          // social networks
          if (Array.isArray(glowaveData.socialNetworks)) {
            setSelectedSocialNetworks(
              glowaveData.socialNetworks.map((sn) => ({
                icon: sn.icon._id || "",
                name: sn.icon.name || "",
                image: sn.icon.image || "",
                url: sn.value || "",
              })),
            );
          }

          // widgets
          if (Array.isArray(glowaveData.widgets)) {
            // Sync isLocked from template widgets to glowave widgets
            const templateWidgets =
              glowaveData.glowavesTemplate?.widgets?.value || [];
            const syncedWidgets = syncWidgetsIsLocked<
              { icon: { _id: string }; position: number; isLocked?: boolean },
              (typeof glowaveData.widgets)[0]
            >(templateWidgets, glowaveData.widgets);

            setSavedWidgets(
              syncedWidgets.map((w) => ({
                icon: w.icon._id || "",
                name: w.name || "",
                url: w.value || "",
                image: w.icon.image || "",
                _id: w._id || "",
                position: w.position,
                totalViews: w.totalViews,
                nameIcon: w.icon.name || "",
                isLocked: w.isLocked ?? false,
              })),
            );
          }

          // contact
          if (glowaveData.contact) {
            setContact({
              firstName: glowaveData.contact.firstName,
              lastName: glowaveData.contact.lastName,
              phoneNumber: glowaveData.contact.phoneNumber,
              email: glowaveData.contact.email,
            });
            setContactEnabled(glowaveData.contact.isPublished || false);
          }

          // glowave template name
          setModelName(glowaveData.glowavesTemplate?.templateName);

          // glowave id format
          setGlowaveIdFormat(glowaveData.glowaveId);

          // lock states
          setLockStates({
            avatar: glowaveData.glowavesTemplate?.avatar.isLocked,
            name: glowaveData.glowavesTemplate?.name.isLocked,
            bio: glowaveData.glowavesTemplate?.bio?.isLocked ?? false,
            socialNetworks:
              glowaveData.glowavesTemplate?.socialNetworks?.isLocked ?? false,
            widgets: glowaveData.glowavesTemplate?.widgets?.isLocked ?? false,
            contact: glowaveData.glowavesTemplate?.contact?.isLocked ?? false,
            designColor:
              glowaveData.glowavesTemplate?.config.value.themeColor.isLocked,
            designTitle:
              glowaveData.glowavesTemplate?.config.value.name.isLocked,
            designPreview:
              glowaveData.glowavesTemplate?.config.value.logo.isLocked,
          });

          setIsPublishedGlowave(glowaveData.isPublished);

          // fetch all widget statistics
          const fetchAllWidgetStatistics = async () => {
            const ids = glowaveData.widgets.map((w) => w._id);
            if (!ids || ids.length === 0) return;

            try {
              const results = await Promise.all(
                ids.map(async (id) => {
                  try {
                    const res = await StatisticsActions.WidgetStatistics(
                      id as string,
                      {
                        // startAt from 2025 to current date
                        startAt: new Date("2025-01-01").toISOString(),
                        endAt: new Date().toISOString(),
                      },
                    );

                    return [
                      id as string,
                      {
                        percentageChange: res.payload.percentageChange,
                        totalViews: res.payload.totalViews,
                        trend: res.payload.trend,
                        visit: res.payload.visit,
                        _id: id as string,
                        icon: res.payload.icon,
                      },
                    ] as const;
                  } catch (err) {
                    handleError(err);
                    return null;
                  }
                }),
              );

              const widgetStatsMap = new Map();

              results.forEach((result) => {
                if (result) {
                  const [id, stats] = result;
                  widgetStatsMap.set(id, stats);
                }
              });

              setWidgetStatsMap(widgetStatsMap);
            } catch (error) {
              handleError(error);
            }
          };

          if (tier === "PREMIUM") {
            fetchAllWidgetStatistics();
          }
        } catch (err: any) {
          if (err.response?.status === 404) {
            setStatus(err.response?.status);
          } else {
            handleError(err);
          }
        }
      };
      fetchGlowaveDetails();
      return;
    }

    if (profileMode === "model" && isEditMode && glowaveTemplateId) {
      const fetchGlowaveTemplatesDetail = async () => {
        try {
          const res =
            await GlowaveActions.GetGlowaveTemplatesDetail(glowaveTemplateId);
          const glowaveTemplatesData = res.payload;

          setModelName(glowaveTemplatesData.templateName);
          // profil
          setFormValues({
            name: glowaveTemplatesData.name.value,
            bio: glowaveTemplatesData.bio.value,
          });

          // avatar
          setPreview(glowaveTemplatesData.avatar.value || undefined);

          // design/config
          if (glowaveTemplatesData.config) {
            setAppName(
              glowaveTemplatesData.config.value.name.value || "GloWave",
            );
            setSelectedBgColor(
              glowaveTemplatesData.config.value.themeColor.value ||
                selectedBgColor,
            );
            setSelectedWidgetBgColor(
              glowaveTemplatesData.config.value.widgetColor.value ||
                selectedWidgetBgColor,
            );
            setSelectedIconColor(
              glowaveTemplatesData.config.value.logoColor.value ||
                selectedIconColor,
            );
            setPreviewPwa(glowaveTemplatesData.config.value.logo.value);
          }

          // social networks
          if (Array.isArray(glowaveTemplatesData.socialNetworks.value)) {
            setSelectedSocialNetworks(
              glowaveTemplatesData.socialNetworks.value.map((sn) => ({
                icon: sn.icon._id || "",
                name: sn.icon.name || "",
                image: sn.icon.image || "",
                url: sn.value || "",
              })),
            );
          }

          // widgets
          if (Array.isArray(glowaveTemplatesData.widgets.value)) {
            setSavedWidgets(
              glowaveTemplatesData.widgets.value.map((w) => ({
                icon: w.icon._id || "",
                name: w.name || "",
                url: w.value || "",
                image: w.icon.image || "",
                _id: w._id || "",
                position: w.position,
                nameIcon: w.icon.name || "",
                isLocked: w.isLocked ?? false,
              })),
            );
          }

          // contact
          if (glowaveTemplatesData.contact) {
            setContact({
              firstName: glowaveTemplatesData.contact.value.firstName,
              lastName: glowaveTemplatesData.contact.value.lastName,
              phoneNumber: glowaveTemplatesData.contact.value.phoneNumber,
              email: glowaveTemplatesData.contact.value.email,
            });
            setContactEnabled(
              glowaveTemplatesData.contact.value.isPublished || false,
            );
          }
          setLockStates({
            avatar: glowaveTemplatesData.avatar.isLocked,
            name: glowaveTemplatesData.name.isLocked,
            bio: glowaveTemplatesData.bio?.isLocked ?? false,
            socialNetworks:
              glowaveTemplatesData.socialNetworks?.isLocked ?? false,
            widgets: glowaveTemplatesData.widgets?.isLocked ?? false,
            contact: glowaveTemplatesData.contact?.isLocked ?? false,
            designColor: glowaveTemplatesData.config.value.themeColor.isLocked,
            designTitle: glowaveTemplatesData.config.value.name.isLocked,
            designPreview: glowaveTemplatesData.config.value.logo.isLocked,
          });

          // glowave id format
          setGlowaveIdFormat(glowaveTemplatesData.glowaveTemplateId);
        } catch (err: any) {
          if (err.response?.status === 404) {
            setStatus(err.response?.status);
          } else {
            handleError(err);
          }
        }
      };
      fetchGlowaveTemplatesDetail();
      return;
    }

    // use glowave template
    if (profileMode === "glowave" && isUseTemplate && glowaveTemplateId) {
      const fetchGlowaveTemplatesDetail = async () => {
        try {
          const res =
            await GlowaveActions.GetGlowaveTemplatesDetail(glowaveTemplateId);
          const glowaveTemplatesData = res.payload;

          setModelName(glowaveTemplatesData.templateName);
          // profil
          setFormValues({
            name: glowaveTemplatesData.name.value,
            bio: glowaveTemplatesData.bio.value,
          });

          // avatar
          setPreview(glowaveTemplatesData.avatar.value || undefined);

          // design/config
          if (glowaveTemplatesData.config) {
            setAppName(
              glowaveTemplatesData.config.value.name.value || "GloWave",
            );
            setSelectedBgColor(
              glowaveTemplatesData.config.value.themeColor.value ||
                selectedBgColor,
            );
            setSelectedWidgetBgColor(
              glowaveTemplatesData.config.value.widgetColor.value ||
                selectedWidgetBgColor,
            );
            setSelectedIconColor(
              glowaveTemplatesData.config.value.logoColor.value ||
                selectedIconColor,
            );
            setPreviewPwa(glowaveTemplatesData.config.value.logo.value);
          }

          // social networks
          if (Array.isArray(glowaveTemplatesData.socialNetworks.value)) {
            setSelectedSocialNetworks(
              glowaveTemplatesData.socialNetworks.value.map((sn) => ({
                icon: sn.icon._id || "",
                name: sn.icon.name || "",
                image: sn.icon.image || "",
                url: sn.value || "",
              })),
            );
          }

          // widgets
          if (Array.isArray(glowaveTemplatesData.widgets.value)) {
            setSavedWidgets(
              glowaveTemplatesData.widgets.value.map((w) => ({
                icon: w.icon._id || "",
                name: w.name || "",
                url: w.value || "",
                image: w.icon.image || "",
                _id: w._id || "",
                position: w.position,
                nameIcon: w.icon.name || "",
                isLocked: w.isLocked ?? false,
              })),
            );
          }

          // contact
          if (glowaveTemplatesData.contact) {
            setContact({
              firstName: glowaveTemplatesData.contact.value.firstName,
              lastName: glowaveTemplatesData.contact.value.lastName,
              phoneNumber: glowaveTemplatesData.contact.value.phoneNumber,
              email: glowaveTemplatesData.contact.value.email,
            });
            setContactEnabled(
              glowaveTemplatesData.contact.value.isPublished || false,
            );
          }

          setLockStates({
            avatar: glowaveTemplatesData.avatar.isLocked,
            name: glowaveTemplatesData.name.isLocked,
            bio: glowaveTemplatesData.bio?.isLocked ?? false,
            socialNetworks:
              glowaveTemplatesData.socialNetworks?.isLocked ?? false,
            widgets: glowaveTemplatesData.widgets?.isLocked ?? false,
            contact: glowaveTemplatesData.contact?.isLocked ?? false,
            designColor: glowaveTemplatesData.config.value.themeColor.isLocked,
            designTitle: glowaveTemplatesData.config.value.name.isLocked,
            designPreview: glowaveTemplatesData.config.value.logo.isLocked,
          });
        } catch (err: any) {
          if (err.response?.status === 404) {
            setStatus(err.response?.status);
          } else {
            handleError(err);
          }
        }
      };
      fetchGlowaveTemplatesDetail();
      return;
    }

    if (profileMode === "glowave" && dataGlowave) {
      setFormValues({
        name: dataGlowave.name,
        bio: dataGlowave.bio,
      });
      setPreview(dataGlowave.avatar);

      if (Array.isArray(dataGlowave.socialNetworks)) {
        setSelectedSocialNetworks(
          dataGlowave.socialNetworks.map((sn: SocialNetworksIcon) => ({
            icon: sn.icon || "",
            name: sn.name || "",
            image: sn.image || "",
            url: sn.value || "",
          })),
        );
      }
      return;
    }

    // eslint-disable-next-line
  }, [isEditMode, id, glowaveTemplateId]);

  useEffect(() => {
    if (
      profileMode === "glowave" &&
      isLimitCreateGlowave &&
      !isEditMode &&
      !createdGlowaveId
    ) {
      navigate(`${RouteNames.MesGloWave}?isLimitCreateGlowave=true`);
      return;
    }

    if (profileMode === "model" && (tier === "FREE" || tier === "BASIC")) {
      navigate(`${RouteNames.MesGloWave}?isNotAllowedCreateModel=true`);
      return;
    }
  }, [
    isLimitCreateGlowave,
    isEditMode,
    createdGlowaveId,
    navigate,
    profileMode,
    tier,
  ]);

  const onSubmit = async (isPublished: boolean) => {
    setIsSubmitting(true);
    const isTempId = (id?: string): boolean =>
      !!id &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        id,
      );

    const submitDataGlowave: CreateGlowaveRequest = {
      glowavesTemplate: glowaveTemplateId,
      // profil
      name: formValues.name.trim(),
      bio: formValues.bio?.trim(),
      avatar: preview,
      // design
      config: {
        name: appName.trim(),
        themeColor: selectedBgColor.toUpperCase(),
        widgetColor: selectedWidgetBgColor,
        logoColor: selectedIconColor,
        logo: previewPwa || "",
      },
      // contact

      contact: {
        firstName: contact.firstName?.trim() || undefined,
        lastName: contact.lastName?.trim() || undefined,
        phoneNumber: contact.phoneNumber?.trim() || undefined,
        email: contact.email?.trim() || undefined,
        isPublished: contactEnabled,
      },

      // social networks
      socialNetworks: selectedSocialNetworks.map((sn) => ({
        icon: sn.icon,
        value: sn.url,
        isPublished: true,
      })),

      // widgets
      widgets: widgets.map((w, idx) => ({
        icon: w.icon,
        name: w.name,
        totalViews: 0,
        value: w.url,
        position: idx,
        isPublished: true,
      })),
      isPublished: isPublished,
    };

    const submitDataUpdateGlowave: CreateGlowaveRequest = {
      glowavesTemplate: glowaveTemplateId,
      // profil
      name: formValues.name.trim(),
      bio: formValues.bio?.trim(),
      avatar: preview,
      // design
      config: {
        name: appName.trim(),
        themeColor: selectedBgColor.toUpperCase(),
        widgetColor: selectedWidgetBgColor,
        logoColor: selectedIconColor,
        logo: previewPwa || "",
      },
      // contact

      contact: {
        firstName: contact.firstName?.trim() || undefined,
        lastName: contact.lastName?.trim() || undefined,
        phoneNumber: contact.phoneNumber?.trim() || undefined,
        email: contact.email?.trim() || undefined,
        isPublished: contactEnabled,
      },

      // social networks
      socialNetworks: selectedSocialNetworks.map((sn) => ({
        icon: sn.icon,
        value: sn.url,
        isPublished: true,
      })),

      // widgets
      widgets: widgets.map((w, idx) => {
        const widgetData: Widgets & { _id?: string } = {
          icon: w.icon,
          name: w.name,
          totalViews: w.totalViews ?? 0,
          value: w.url,
          position: idx,
          isPublished: true,
        };

        if (w._id && !isTempId(w._id)) {
          widgetData._id = w._id;
        }

        return widgetData;
      }),

      isPublished: checkIsPublishedGlowave(isPublished),
    };

    const submitDataTemplate: CreateGlowaveTemplatesRequest = {
      templateName: modelName?.trim(),
      avatar: {
        value: preview,
        isLocked: lockStates.avatar,
      },
      name: {
        value: formValues.name.trim(),
        isLocked: lockStates.name,
      },
      bio: {
        value: formValues.bio?.trim(),
        isLocked: lockStates.bio,
      },
      socialNetworks: {
        value: selectedSocialNetworks.map((sn) => ({
          icon: sn.icon,
          value: sn.url,
          isPublished: true,
        })),
        isLocked: lockStates.socialNetworks,
      },
      widgets: {
        value: widgets.map((w, idx) => ({
          icon: w.icon,
          name: w.name,
          value: w.url,
          position: idx,
          isPublished: true,
          isLocked: w.isLocked ?? false,
        })),
        isLocked: lockStates.widgets,
      },
      config: {
        value: {
          name: {
            value: appName.trim(),
            isLocked: lockStates.designTitle,
          },
          themeColor: {
            value: selectedBgColor.toUpperCase(),
            isLocked: lockStates.designColor,
          },
          widgetColor: {
            value: selectedWidgetBgColor,
            isLocked: lockStates.designColor,
          },
          logoColor: {
            value: selectedIconColor,
            isLocked: lockStates.designColor,
          },
          logo: {
            value: previewPwa || "",
            isLocked: lockStates.designPreview,
          },
        },
      },

      contact: {
        value: {
          firstName: contact.firstName?.trim() || undefined,
          lastName: contact.lastName?.trim() || undefined,
          phoneNumber: contact.phoneNumber?.trim() || undefined,
          email: contact.email?.trim() || undefined,
          isPublished: contactEnabled,
        },
        isLocked: lockStates.contact,
      },

      isPublished: isPublished,
    };

    const submitDataUpdateTemplate: CreateGlowaveTemplatesRequest = {
      templateName: modelName?.trim(),
      avatar: {
        value: preview,
        isLocked: lockStates.avatar,
      },
      name: {
        value: formValues.name.trim(),
        isLocked: lockStates.name,
      },
      bio: {
        value: formValues.bio?.trim(),
        isLocked: lockStates.bio,
      },
      socialNetworks: {
        value: selectedSocialNetworks.map((sn) => ({
          icon: sn.icon,
          value: sn.url,
          isPublished: true,
        })),
        isLocked: lockStates.socialNetworks,
      },
      widgets: {
        value: widgets.map((w, idx) => ({
          icon: w.icon,
          name: w.name,
          value: w.url,
          position: idx,
          isPublished: true,
          isLocked: w.isLocked ?? false,
          ...(w._id && !isTempId(w._id) ? { _id: w._id } : {}),
        })),
        isLocked: lockStates.widgets,
      },
      config: {
        value: {
          name: {
            value: appName.trim(),
            isLocked: lockStates.designTitle,
          },
          themeColor: {
            value: selectedBgColor.toUpperCase(),
            isLocked: lockStates.designColor,
          },
          widgetColor: {
            value: selectedWidgetBgColor,
            isLocked: lockStates.designColor,
          },
          logoColor: {
            value: selectedIconColor,
            isLocked: lockStates.designColor,
          },
          logo: {
            value: previewPwa || "",
            isLocked: lockStates.designPreview,
          },
        },
      },

      contact: {
        value: {
          firstName: contact.firstName?.trim() || undefined,
          lastName: contact.lastName?.trim() || undefined,
          phoneNumber: contact.phoneNumber?.trim() || undefined,
          email: contact.email?.trim() || undefined,
          isPublished: contactEnabled,
        },
        isLocked: lockStates.contact,
      },

      isPublished: isPublished,
    };

    if (profileMode === "glowave" && !isEditMode) {
      if (isLimitGlowave && isPublished) {
        toast.error(
          `Votre contenu a bien été sauvegardé.
La limite de publication de GloWave Profile associée à votre abonnement est atteinte.
Ajoutez une GloWave Profile à votre abonnement pour pouvoir la publier.`,
        );
        const dataRequest = {
          ...submitDataGlowave,
          isPublished: false,
        };
        try {
          const res = await GlowaveActions.CreateGlowave(dataRequest);

          const queryParams = new URLSearchParams({
            mode: "glowave",
            edit: "true",
            glowave_id: res.payload._id,
          });
          navigate(
            `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
          );
        } catch (error: any) {
          handleError(error);
        } finally {
          setIsSubmitting(false);
        }
        return;
      }

      try {
        const res = await GlowaveActions.CreateGlowave(submitDataGlowave);
        toast.success("GloWave Profile créé avec succès");
        setGlowaves(res.payload.usedGlowave, res.payload.totalGlowave);
        setCreatedGlowaveId(res.payload._id);

        if (res.payload.isPublished) {
          setShowConfirmPopup(true);
        }
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
    if (profileMode === "model" && !isEditMode) {
      try {
        await GlowaveActions.CreateGlowaveTemplates(submitDataTemplate);
        toast.success("GloWave Profile template créé avec succès");
        navigate(`${RouteNames.MesGloWave}?tab=model`);
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (profileMode === "glowave" && isEditMode && id) {
      try {
        const res = await GlowaveActions.UpdateGlowave(
          id,
          submitDataUpdateGlowave,
        );
        if (!isPublishedGlowave && isPublished && isLimitGlowave) {
          toast.error(
            `Votre contenu a bien été sauvegardé.
La limite de publication de GloWave Profile associée à votre abonnement est atteinte.
Ajoutez une GloWave Profile à votre abonnement pour pouvoir la publier.`,
          );
        } else {
          toast.success("GloWave Profile mis à jour avec succès");
        }
        setGlowaves(res.payload.usedGlowave, res.payload.totalGlowave);
        setIsPublishedGlowave(res.payload.isPublished);
        // navigate(`${RouteNames.MesGloWave}?tab=glowave`);
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
    if (profileMode === "model" && isEditMode && glowaveTemplateId) {
      try {
        await GlowaveActions.UpdateGlowaveTemplates(
          glowaveTemplateId,
          submitDataUpdateTemplate,
        );
        toast.success("GloWave Profile template mis à jour avec succès");
        // navigate(`${RouteNames.MesGloWave}?tab=model`);
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);

    // Scroll to active tab on mobile
    const tabButton = tabRefs.current[tab];
    if (tabButton && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const containerRect = container.getBoundingClientRect();
      const tabRect = tabButton.getBoundingClientRect();

      const scrollLeft = container.scrollLeft;
      const tabLeft = tabRect.left - containerRect.left + scrollLeft;
      const tabWidth = tabRect.width;
      const containerWidth = containerRect.width;

      // Calculate center position
      const targetScroll = tabLeft - containerWidth / 2 + tabWidth / 2;

      container.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const handleRedirect = () => {
    navigate(`${RouteNames.MesGloWave}?tab=${profileMode}`);
  };
  // Upload image
  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate max size 10MB
    const TEN_MB = 10 * 1000 * 1000;

    const isAllowedType =
      ["image/png", "image/jpeg", "image/webp"].includes(file.type) ||
      /\.(png|jpe?g|webp)$/i.test(file.name);

    if (file.size > TEN_MB) {
      toast.error("L'image ne doit pas dépasser 10 Mo");
      if (e.target) e.target.value = "";
      return;
    }

    if (!isAllowedType) {
      toast.error("Veuillez utiliser un fichier PNG, JPG, JPEG ou WEBP");
      if (e.target) e.target.value = "";
      return;
    }

    setIsUploadingAvatar(true);
    try {
      const res = await UploadActions.UploadFile(file);
      const uploadedUrl = res.payload[0];
      if (uploadedUrl) {
        setPreview(uploadedUrl);
        // localStorage.setItem("avatarUrl", uploadedUrl);
      }
    } catch (err: any) {
      handleError(err);
    } finally {
      setIsUploadingAvatar(false);
      if (e.target) e.target.value = "";
    }
  };

  const onFileChangePWA = async (file: File): Promise<string | undefined> => {
    setIsUploadingPWA(true);
    try {
      const res = await UploadActions.UploadFile(file);
      const uploadedUrl = res.payload[0];
      setPreviewPwa(uploadedUrl);
      localStorage.setItem("customIcon", uploadedUrl);
      return uploadedUrl;
    } catch (err: any) {
      handleError(err);
    } finally {
      setIsUploadingPWA(false);
    }
  };

  const handleFieldChange = (field: string, value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSocialNetworkAdd = (network: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }) => {
    // Validation for tier limits (FREE/BASIC are unlimited in new version)
    // if (tier === "PREMIUM" && selectedSocialNetworks.length >= 10) {
    //   toast.error(
    //     "Votre forfait Premium permet uniquement 10 liens sociaux. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
    //   );
    //   return;
    // }

    setSelectedSocialNetworks([
      ...selectedSocialNetworks,
      {
        icon: network.icon,
        name: network.name,
        image: network.image,
        url: network.url,
      },
    ]);
  };

  const handleSocialNetworkUpdate = (
    index: number,
    network: {
      icon: string;
      name: string;
      image: string;
      url: string;
    },
  ) => {
    setSelectedSocialNetworks((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              icon: network.icon,
              name: network.name,
              image: network.image,
              url: network.url,
            }
          : item,
      ),
    );
  };

  const handleSocialNetworkDelete = (index: number) => {
    setSelectedSocialNetworks((prev) => prev.filter((_, i) => i !== index));
  };

  const handleOptionSelect = (optionId: string) => {
    // Handle different options here
    switch (optionId) {
      case "view-app":
        // Navigate to the info page with a default user ID for preview
        setShowPreview(true);
        break;
      case "user-management":
        // Handle user management
        break;
      case "duplicate-glowave":
        // Handle duplicate
        break;
      // Add more cases as needed
      default:
        break;
    }
  };

  const handleModelNameClick = () => {
    setIsEditingModelName(true);
  };

  const handleModelNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setModelName(e.target.value);
  };

  const handleModelNameBlur = () => {
    setIsEditingModelName(false);
  };

  const handleModelNameKeyPress = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Enter") {
      setIsEditingModelName(false);
    }
  };

  const handleLockToggle = (field: keyof typeof lockStates) => {
    setLockStates((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case "profil":
        return (
          <Profil
            avatar={preview}
            onFileChange={onFileChange}
            onFieldChange={handleFieldChange}
            profileMode={profileMode}
            onSocialNetworkAdd={handleSocialNetworkAdd}
            onSocialNetworkUpdate={handleSocialNetworkUpdate}
            onSocialNetworkDelete={handleSocialNetworkDelete}
            //save state
            nameValue={formValues.name}
            bioValue={formValues.bio}
            selectedSocialNetworks={selectedSocialNetworks}
            isUploadingAvatar={isUploadingAvatar}
            // Lock states for model
            lockStates={{
              avatar: lockStates.avatar,
              title: lockStates.name,
              bio: lockStates.bio,
              social: lockStates.socialNetworks,
            }}
            onLockToggle={(field: string) => {
              if (field === "avatar") {
                handleLockToggle("avatar");
              } else if (field === "title") {
                handleLockToggle("name");
              } else if (field === "bio") {
                handleLockToggle("bio");
              } else if (field === "social") {
                handleLockToggle("socialNetworks");
              }
            }}
          />
        );
      case "design":
        return (
          <DesignPage
            avatarPwa={previewPwa || ""}
            profileMode={profileMode}
            selectedBgColor={selectedBgColor}
            selectedWidgetBgColor={selectedWidgetBgColor}
            selectedIconColor={selectedIconColor}
            onBgColorChange={setSelectedBgColor}
            onWidgetBgColorChange={setSelectedWidgetBgColor}
            onIconColorChange={setSelectedIconColor}
            onAppNameChange={setAppName}
            appName={appName}
            onFileChange={onFileChangePWA}
            isUploadingPWA={isUploadingPWA}
            // Lock states for model
            lockStates={{
              color: lockStates.designColor,
              title: lockStates.designTitle,
              preview: lockStates.designPreview,
            }}
            onLockToggle={(field: string) => {
              if (field === "color") {
                handleLockToggle("designColor");
              } else if (field === "title") {
                handleLockToggle("designTitle");
              } else if (field === "preview") {
                handleLockToggle("designPreview");
              }
            }}
          />
        );
      case "widgets":
        return (
          <WidgetPage
            widgetStatsMap={widgetStatsMap}
            profileMode={profileMode}
            widgets={widgets}
            setSavedWidgets={setSavedWidgets}
            // Lock states for model
            lockStates={{
              widgets: lockStates.widgets,
            }}
            onLockToggle={() => {
              handleLockToggle("widgets");
            }}
          />
        );
      case "contact":
        return (
          <ContactPage
            profileMode={profileMode}
            contact={contact}
            setContact={setContact}
            isEnabled={contactEnabled}
            onToggleEnabled={() => setContactEnabled((prev) => !prev)}
            // Lock states for model
            lockStates={{
              contact: lockStates.contact,
            }}
            onLockToggle={() => {
              handleLockToggle("contact");
            }}
          />
        );
      default:
        return null;
    }
  };

  if (status === 404) {
    return <NotFoundPage />;
  }

  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="ml-[10px] flex w-full items-center justify-between">
          <ButtonReturn onClick={handleRedirect} />
          <p className="text-lg font-semibold text-white">
            {profileMode === "glowave" ? "GloWave Profile" : "Modèle"}
          </p>

          <div className="flex justify-center gap-[10px]">
            <div className="relative hidden md:block">
              <ButtonAction
                icon={
                  <img
                    src="/assets/setting-icon.svg"
                    alt="Plus"
                    width={18}
                    height={18}
                  />
                }
                onClick={() => setShowOptionsPopup(true)}
                className="transition-opacity hover:opacity-80"
              />

              {/* Options Popup positioned relative to button */}
              <OptionsPopup
                isOpen={showOptionsPopup}
                onClose={() => setShowOptionsPopup(false)}
                onOptionSelect={handleOptionSelect}
                onSaveDraft={onSubmit}
                glowaveId={id}
                glowaveTemplateId={glowaveTemplateId || ""}
                glowaveIdFormat={glowaveIdFormat}
                glowaveTitle={formValues.name}
                profileMode={profileMode}
                className="hidden md:block"
                isPublishedGlowave={isPublishedGlowave}
              />
            </div>

            {profileMode === "glowave" && isEditMode && (
              <ButtonAction
                icon={<img src={Share} alt="Share" width={18} height={18} />}
                onClick={() => setShowQrPopup(true)}
                className="hidden transition-opacity hover:opacity-80 md:flex"
              />
            )}

            {profileMode === "glowave" && !isPublishedGlowave && (
              <ButtonAction
                icon={
                  <div className="text-lavenderGray">
                    <AppIcon
                      src="/assets/update-icon.svg#id"
                      width={18}
                      height={18}
                    />
                  </div>
                }
                onClick={() => onSubmit(false)}
                className="transition-opacity hover:opacity-80"
              />
            )}

            <CommonButton
              variant="primary"
              onClick={() => {
                onSubmit(true);
              }}
              disabled={isSubmitting}
            >
              <p className="text-base font-normal">
                {profileMode === "glowave" ? "Publier" : "Mettre à jour"}
              </p>
            </CommonButton>
          </div>
        </div>
      </NavBar>
      <div className="relative">
        <ButtonNavbarMobile
          setShowPreview={setShowPreview}
          setShowOptionsPopup={setShowOptionsPopup}
          setShowQrPopup={setShowQrPopup}
          isEditMode={isEditMode}
          profileMode={profileMode}
        />
        <OptionsPopup
          isOpen={showOptionsPopup}
          onClose={() => setShowOptionsPopup(false)}
          onOptionSelect={handleOptionSelect}
          onSaveDraft={onSubmit}
          glowaveId={id}
          glowaveTemplateId={glowaveTemplateId || ""}
          glowaveIdFormat={glowaveIdFormat}
          glowaveTitle={formValues.name}
          profileMode={profileMode}
          className={cn(
            "fixed left-0 right-0 block min-w-[100px] md:hidden",
            isAdminMode ? "top-[175px]" : "top-[132px]",
          )}
          isPublishedGlowave={isPublishedGlowave}
        />
      </div>
      {/* Split Layout Content */}
      <div className="flex flex-col lg:min-h-screen lg:flex-row">
        {/* Left Panel - Editing Form */}
        <div className="mb-10 flex-1 overflow-y-auto p-4 pt-[100px] md:mb-0 md:pt-8">
          <div className="mx-auto max-w-[600px]">
            <div className="mb-3 font-medium text-textMeglowave">
              {profileMode === "model" ? (
                isEditingModelName ? (
                  <div className="flex w-full items-center justify-center gap-2">
                    <input
                      type="text"
                      value={modelName}
                      placeholder="Team exemple"
                      onChange={handleModelNameChange}
                      onBlur={handleModelNameBlur}
                      onKeyPress={handleModelNameKeyPress}
                      className="border-b border-gray-300 bg-transparent text-center text-white outline-none placeholder:text-textMeglowave focus:border-white"
                      autoFocus
                    />
                    <img src={Pen} alt="Pen" />
                  </div>
                ) : (
                  <button
                    className="flex w-full items-center justify-center gap-2 transition-opacity hover:opacity-80"
                    onClick={handleModelNameClick}
                  >
                    <p className="line-clamp-1 w-max max-w-[200px] break-all">
                      {modelName}
                    </p>
                    <img src={Pen} alt="Pen" />
                  </button>
                )
              ) : (
                <div className="text-center">
                  {modelName ? (
                    <GlowaveType
                      title={modelName}
                      content={`Votre application est basée sur le modèle : ${modelName}`}
                    />
                  ) : (
                    <GlowaveType
                      title="Application sans modèle"
                      content="Votre application est autonomne et ne dépends d'aucun modèle."
                    />
                  )}
                </div>
              )}
            </div>
            <div
              ref={scrollContainerRef}
              className="tab-scrollbar mb-[30px] flex items-center justify-center overflow-x-auto px-4 sm:overflow-visible sm:px-0"
            >
              <div className="-mx-[12px] flex min-w-max flex-nowrap items-center gap-1 rounded-full border-2 border-lightGray p-1 sm:mx-0">
                {tabs.map((tab) => (
                  <ButtonNavigate
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[tab.id] = el;
                    }}
                    onClick={() => handleTabChange(tab.id)}
                    isActive={activeTab === tab.id}
                    icon={tab.icon}
                    widthIcon={tab.id === "design" ? 22 : 18}
                    heightIcon={tab.id === "design" ? 22 : 18}
                    className="text-sm text-lavenderGray md:text-base"
                  >
                    {tab.label}
                  </ButtonNavigate>
                ))}
              </div>
            </div>

            {/* Form Content */}
            {renderContent()}
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className="hidden min-h-screen bg-darkMode md:block md:min-h-0">
          <div className="sticky top-0 min-h-screen">
            <p className="p-[15px] text-xs text-lavenderGray">Preview</p>
            <div className="flex h-full items-center justify-center pb-20">
              <IphoneLayout
                name={formValues.name}
                bio={formValues.bio}
                avatar={preview}
                selectedSocialNetworks={selectedSocialNetworks}
                backgroundColor={selectedBgColor}
                widgets={widgets}
                widgetBackgroundColor={selectedWidgetBgColor}
                widgetTextColor={selectedIconColor}
                // id={id}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-[100] bg-black/40">
          <div className="flex h-full w-full flex-col items-center justify-center">
            <Loading />
            <p className="mt-3 text-base font-medium text-lavenderGray">
              Votre GloWave Profile est en cours de publication
            </p>
          </div>
        </div>
      )}

      {/* Confirm Popup */}
      <PopupActionConfirm
        isOpen={showConfirmPopup}
        title="Votre GloWave Profile est en ligne !"
        description="Souhaitez vous rajouter une carte PVC ?"
        cancelText="Non merci !"
        confirmText="Commander ma carte"
        onCancel={() => {
          setShowConfirmPopup(false);
          const targetId = createdGlowaveId || id;
          const queryParams = new URLSearchParams({
            mode: "glowave",
            edit: "true",
            glowave_id: targetId,
          });
          navigate(
            `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?${queryParams.toString()}`,
          );
        }}
        onConfirm={() => {
          setShowConfirmPopup(false);
          navigate(RouteNames.Shop);
        }}
      />
      {showPreview && (
        <PreviewLayout
          name={formValues.name}
          bio={formValues.bio}
          preview={preview}
          backgroundColor={selectedBgColor}
          widgets={widgets}
          widgetBackgroundColor={selectedWidgetBgColor}
          widgetTextColor={selectedIconColor}
          onClose={() => setShowPreview(false)}
          selectedSocialNetworks={selectedSocialNetworks}
          id={id}
        />
      )}

      {showQrPopup && (
        <>
          <Overlay isOpen={showQrPopup} onClose={() => setShowQrPopup(false)} />
          <div className="fixed left-1/2 top-1/2 z-50 w-[360px] -translate-x-1/2 -translate-y-1/2">
            <QrPopup
              onClose={() => setShowQrPopup(false)}
              className="p-5"
              classNameClose="rounded"
              id={id}
            />
          </div>
        </>
      )}
    </>
  );
};

export default CreateGlowave;
