import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import { Spinner } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";

import ButtonAdd from "@/assets/button_add.svg";
// import Cheveron from "@/assets/chevron-icon.svg";
import LockIcon from "@/assets/lock-red.svg";
import pen from "@/assets/pen-icon.svg";
import picture from "@/assets/picture-icon.svg";
// import Right from "@/assets/right.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { profileGlowaveSchema } from "@/services/app/validate";
import { IconActions } from "@/services/icon/actions";
import { useMembershipStore } from "@/services/membership/stores";
import { useFieldDisabled } from "@/utils/disable-lock-role";

import InformationSocialPopup from "./information-social-popup";
import PersonalWidgetPdf from "./personal-widget-pdf";
import PopupUpdatePackage from "./popup-update-package";
import SocialNetworkPopup from "./socialnetwork-popup";

export type ProfileFormValues = z.infer<typeof profileGlowaveSchema>;

interface ProfilProps {
  avatar: string | undefined;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFieldChange: (field: string, value: string) => void;
  nameValue: string;
  bioValue?: string;
  profileMode?: "glowave" | "model";
  selectedSocialNetworks?: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }[];
  onSocialNetworkAdd?: (network: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }) => void;
  onSocialNetworkUpdate?: (
    index: number,
    network: {
      icon: string;
      name: string;
      image: string;
      url: string;
    },
  ) => void;
  onSocialNetworkDelete?: (index: number) => void;
  isUploadingAvatar?: boolean;
  // Lock state props
  lockStates?: {
    avatar: boolean;
    title: boolean;
    bio: boolean;
    social: boolean;
  };
  onLockToggle?: (field: string) => void;
}

const Profil = ({
  avatar,
  onFileChange,
  onFieldChange,
  profileMode = "glowave",
  selectedSocialNetworks = [],
  nameValue,
  bioValue,
  onSocialNetworkAdd,
  onSocialNetworkUpdate,
  onSocialNetworkDelete,
  isUploadingAvatar = false,
  lockStates = {
    avatar: false,
    title: false,
    bio: false,
    social: false,
  },
  onLockToggle,
}: ProfilProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isUpdatePackagePopupOpen, setIsUpdatePackagePopupOpen] =
    useState(false);
  const { isFieldDisabled, isLockIconDisabled } = useFieldDisabled(lockStates);
  const { tier } = useMembershipStore();

  const handleError = useHandleError();

  const [selectedNetwork, setSelectedNetwork] = useState<{
    icon: string;
    name: string;
    image: string;
  } | null>(null);

  const [editingNetwork, setEditingNetwork] = useState<{
    icon: string;
    name: string;
    image: string;
    url: string;
    index: number;
  } | null>(null);

  const [pdfIconId, setPdfIconId] = useState<string | null>(null);

  useEffect(() => {
    const fetchPdfIcon = async () => {
      try {
        const res = await IconActions.GetListIcon();
        const pdfIcon = res.payload.find(
          (i: { name: string }) => i.name.toLowerCase() === "pdf",
        );
        if (pdfIcon) {
          setPdfIconId(pdfIcon._id);
        }
      } catch (err) {
        handleError(err);
      }
    };
    fetchPdfIcon();
  }, []);

  const { control } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileGlowaveSchema),
    defaultValues: {
      name: "",
      bio: "",
    },
  });

  const handleSocialNetworkSelect = (network: {
    icon: string;
    name: string;
    image: string;
  }) => {
    setSelectedNetwork(network);
  };

  const handleSocialNetworkAdd = (widget: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }) => {
    if (onSocialNetworkAdd && selectedNetwork) {
      onSocialNetworkAdd({
        icon: selectedNetwork.icon,
        name: selectedNetwork.name,
        image: selectedNetwork.image,
        url: widget.url,
      });
    }
    setSelectedNetwork(null);
    setIsPopupOpen(false);
  };

  const handlePdfWidgetAdded = (widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
  }) => {
    if (onSocialNetworkAdd && selectedNetwork) {
      onSocialNetworkAdd({
        icon: widget.icon,
        name: widget.name,
        image: widget.image,
        url: widget.url,
      });
    }
    setSelectedNetwork(null);
    setIsPopupOpen(false);
  };

  const handlePdfWidgetUpdate = (widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
  }) => {
    if (onSocialNetworkUpdate && editingNetwork) {
      onSocialNetworkUpdate(editingNetwork.index, {
        icon: widget.icon,
        name: widget.name,
        image: widget.image,
        url: widget.url,
      });
    }
    setEditingNetwork(null);
  };

  const handleEditSocialNetwork = (index: number) => {
    const network = selectedSocialNetworks[index];
    setEditingNetwork({
      icon: network.icon,
      name: network.name,
      image: network.image,
      url: network.url,
      index: index,
    });
  };

  const handleSocialNetworkUpdate = (widget: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }) => {
    if (onSocialNetworkUpdate && editingNetwork) {
      onSocialNetworkUpdate(editingNetwork.index, {
        icon: editingNetwork.icon,
        name: editingNetwork.name,
        image: editingNetwork.image,
        url: widget.url,
      });
    }
    setEditingNetwork(null);
  };

  const handleSocialNetworkDelete = (index: number) => {
    if (onSocialNetworkDelete) {
      onSocialNetworkDelete(index);
    }
    setEditingNetwork(null);
  };

  const isModel = profileMode === "model";

  const onAddLinkBio = () => {
    if (tier === "FREE" && selectedSocialNetworks.length === 2) {
      toast.error(
        "Votre forfait Free permet uniquement 2 liens sociaux. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      setIsUpdatePackagePopupOpen(true);
      return false;
    }

    if (tier === "BASIC" && selectedSocialNetworks.length === 5) {
      toast.error(
        "Votre forfait Basic permet uniquement 5 liens sociaux. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      setIsUpdatePackagePopupOpen(true);
      return false;
    }

    if (tier === "PREMIUM" && selectedSocialNetworks.length === 10) {
      toast.error(
        "Votre forfait Premium permet uniquement 10 liens sociaux. Veuillez mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité",
      );
      setIsUpdatePackagePopupOpen(true);
      return false;
    }

    return !isFieldDisabled("social") && setIsPopupOpen(true);
  };

  return (
    <div className="">
      {/* Profile Section */}
      <div className="flex flex-col gap-3">
        {/* avatar section */}
        <div
          className={cn(
            "flex w-full items-center justify-between",
            (isModel || lockStates.avatar) && "rounded-xl bg-lightGray p-3",
          )}
        >
          <input
            type="file"
            hidden
            accept="image/*"
            ref={fileInputRef}
            onChange={onFileChange}
          />

          {/* select picture */}
          <div
            className={cn(
              "card-social relative flex size-20 items-center justify-center rounded-full",
              isFieldDisabled("avatar") || (!isModel && lockStates.avatar)
                ? "cursor-not-allowed opacity-50"
                : "cursor-pointer",
            )}
            onClick={() =>
              !isUploadingAvatar &&
              ((!isModel && !lockStates.avatar) ||
                (isModel && !isFieldDisabled("avatar"))) &&
              fileInputRef.current?.click()
            }
          >
            {/* avatar */}
            {avatar ? (
              <img
                src={avatar}
                alt="avatar"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <img src={picture} alt="image icon" className="size-8" />
            )}
            {/* pen icon */}
            <div
              className={cn(
                "absolute bottom-0 right-0 flex size-6 cursor-pointer items-center justify-center rounded-full bg-electricPurple",
                isFieldDisabled("avatar") || (!isModel && lockStates.avatar)
                  ? "cursor-not-allowed"
                  : "cursor-pointer",
              )}
            >
              <img src={pen} alt="pen icon" className="size-3" />
            </div>

            {/* Loading overlay */}
            {isUploadingAvatar && (
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50">
                <Spinner size={24} className="text-white" />
              </div>
            )}
          </div>

          {/* icon lock */}
          {(isModel || lockStates.avatar) && (
            <div className="">
              <button
                onClick={() => onLockToggle?.("avatar")}
                disabled={isLockIconDisabled || (!isModel && lockStates.avatar)}
                className={cn(
                  (isLockIconDisabled || (!isModel && lockStates.avatar)) &&
                    "cursor-not-allowed",
                )}
              >
                <img
                  src={lockStates.avatar ? LockIcon : UnlockIcon}
                  alt={lockStates.avatar ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.avatar ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
        </div>

        {/* Application Title */}
        <div
          className={cn(
            (isModel || lockStates.title) && "rounded-xl bg-lightGray p-3",
            (isFieldDisabled("title") || (!isModel && lockStates.title)) &&
              "cursor-not-allowed",
          )}
        >
          {(isModel || lockStates.title) && (
            <div className="flex w-full justify-end">
              <button
                onClick={() => onLockToggle?.("title")}
                disabled={isLockIconDisabled || (!isModel && lockStates.title)}
                className={cn(
                  (isLockIconDisabled || (!isModel && lockStates.title)) &&
                    "cursor-not-allowed",
                )}
              >
                <img
                  src={lockStates.title ? LockIcon : UnlockIcon}
                  alt={lockStates.title ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.title ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <BaseLabel
              title={isModel ? "Titre de l'application" : "Titre de la GloWave"}
            />

            <Controller
              name="name"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder={
                      isModel
                        ? "Votre titre de l'application"
                        : "Titre de votre GloWave"
                    }
                    error={error?.message}
                    value={nameValue}
                    isShowClear={
                      (isModel && !isFieldDisabled("title")) ||
                      (!isModel && !lockStates.title)
                    }
                    maxLength={25}
                    disabled={
                      isFieldDisabled("title") || (!isModel && lockStates.title)
                    }
                    onChange={(e) => {
                      field.onChange(e);
                      onFieldChange("name", e.target.value);
                      // setTitleLength(e.target.value.length);
                    }}
                  />
                  <p className="mt-1 text-right text-[10px] text-boderSidebar">
                    {nameValue.length}/25
                  </p>
                </>
              )}
            />
          </div>
        </div>

        {/* Bio Section */}
        <div
          className={cn(
            (isModel || lockStates.bio) && "rounded-xl bg-lightGray p-3",
            (isFieldDisabled("bio") || (!isModel && lockStates.bio)) &&
              "cursor-not-allowed",
          )}
        >
          {(isModel || lockStates.bio) && (
            <div className="flex w-full justify-end">
              <button
                onClick={() => onLockToggle?.("bio")}
                disabled={isLockIconDisabled || (!isModel && lockStates.bio)}
                className={cn(
                  (isLockIconDisabled || (!isModel && lockStates.bio)) &&
                    "cursor-not-allowed",
                )}
              >
                <img
                  src={lockStates.bio ? LockIcon : UnlockIcon}
                  alt={lockStates.bio ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.bio ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <BaseLabel title="Bio" />
            <Controller
              name="bio"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseTextarea
                    {...field}
                    placeholder={
                      isModel ? "Votre bio ici..." : "Votre bio ici..."
                    }
                    error={error?.message}
                    className="h-32"
                    maxLength={80}
                    value={bioValue}
                    disabled={
                      isFieldDisabled("bio") || (!isModel && lockStates.bio)
                    }
                    onChange={(e) => {
                      field.onChange(e);
                      onFieldChange("bio", e.target.value);
                      // setBioLength(e.target.value.length);
                    }}
                  />
                  <p className="mt-1 text-right text-[10px] text-boderSidebar">
                    {bioValue?.length || 0}/80
                  </p>
                </>
              )}
            />
          </div>
        </div>

        {/* Social Networks Section - Hidden in edit mode */}

        <div className="mb-[30px] flex items-center gap-2 text-sm text-gray-400">
          <div
            className={cn(
              "flex w-full justify-between",
              (isModel || lockStates.social) && "rounded-xl bg-lightGray p-3",
              (isFieldDisabled("social") || (!isModel && lockStates.social)) &&
                "cursor-not-allowed",
            )}
          >
            {selectedSocialNetworks.length > 0 ? (
              <div className="flex items-center gap-[10px]">
                <div className="flex gap-3">
                  {selectedSocialNetworks.map((network, index) => (
                    <img
                      key={`${network.image}-${index}`}
                      src={network.image}
                      alt={network.name}
                      className={cn(
                        "size-5 transition-opacity hover:opacity-50",
                        isFieldDisabled("social") ||
                          (!isModel && lockStates.social)
                          ? "cursor-not-allowed opacity-50"
                          : "cursor-pointer",
                      )}
                      onClick={() =>
                        ((isModel && !isFieldDisabled("social")) ||
                          (!isModel && !lockStates.social)) &&
                        handleEditSocialNetwork(index)
                      }
                    />
                  ))}
                </div>
                <button
                  // onClick={() =>
                  //   !isFieldDisabled("social") && setIsPopupOpen(true)
                  // }
                  onClick={onAddLinkBio}
                  disabled={
                    isFieldDisabled("social") || (!isModel && lockStates.social)
                  }
                  className={cn(
                    (isFieldDisabled("social") ||
                      (!isModel && lockStates.social)) &&
                      "cursor-not-allowed opacity-50",
                  )}
                >
                  <img src={ButtonAdd} alt="ButtonAdd" className="size-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-[10px]">
                Ajoutez vos réseaux sociaux
                <button
                  onClick={() =>
                    !isFieldDisabled("social") && setIsPopupOpen(true)
                  }
                  disabled={
                    isFieldDisabled("social") || (!isModel && lockStates.social)
                  }
                  className={cn(
                    (isFieldDisabled("social") ||
                      (!isModel && lockStates.social)) &&
                      "cursor-not-allowed opacity-50",
                  )}
                >
                  <img src={ButtonAdd} alt="ButtonAdd" className="size-5" />
                </button>
              </div>
            )}
            {(isModel || lockStates.social) && (
              <div className="">
                <button
                  onClick={() => onLockToggle?.("social")}
                  disabled={
                    isLockIconDisabled || (!isModel && lockStates.social)
                  }
                  className={cn(
                    (isLockIconDisabled || (!isModel && lockStates.social)) &&
                      "cursor-not-allowed",
                  )}
                >
                  <img
                    src={lockStates.social ? LockIcon : UnlockIcon}
                    alt={lockStates.social ? "lock" : "unlock"}
                    className={cn(
                      "size-6 rounded-sm p-[5px] transition-colors",
                      lockStates.social ? "bg-LockRed" : "card-social",
                    )}
                  />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Social Network Popup */}
        <SocialNetworkPopup
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          onSelect={handleSocialNetworkSelect}
          selectedNetworks={selectedSocialNetworks.map(
            (network) => network.image,
          )}
          tier={tier}
        />

        {/* PDF Widget Popup - Add Mode */}
        {selectedNetwork && pdfIconId && selectedNetwork.icon === pdfIconId && (
          <>
            <Overlay
              isOpen={true}
              onClose={() => {
                setSelectedNetwork(null);
                setIsPopupOpen(false);
              }}
            />
            <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-[600px] -translate-x-1/2 -translate-y-1/2 px-4">
              <PersonalWidgetPdf
                mode="create"
                onBackToCard={() => {
                  setSelectedNetwork(null);
                }}
                onBackToRoot={() => {
                  setSelectedNetwork(null);
                  setIsPopupOpen(false);
                }}
                onWidgetAdded={handlePdfWidgetAdded}
              />
            </div>
          </>
        )}

        {/* Information Social Popup - Add Mode */}
        {selectedNetwork &&
          (!pdfIconId || selectedNetwork.icon !== pdfIconId) && (
            <InformationSocialPopup
              selectedSocialMedia={selectedNetwork}
              onBackToCard={() => {
                setSelectedNetwork(null);
              }}
              onBackToRoot={() => {
                setSelectedNetwork(null);
                setIsPopupOpen(false);
              }}
              onWidgetAdded={handleSocialNetworkAdd}
            />
          )}

        {/* PDF Widget Popup - Edit Mode */}
        {editingNetwork && pdfIconId && editingNetwork.icon === pdfIconId && (
          <>
            <Overlay
              isOpen={true}
              onClose={() => {
                setEditingNetwork(null);
              }}
            />
            <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-[600px] -translate-x-1/2 -translate-y-1/2 px-4">
              <PersonalWidgetPdf
                mode="edit"
                initialTitle={editingNetwork.name}
                initialUrl={editingNetwork.url}
                initialId={undefined}
                onBackToCard={() => {
                  setEditingNetwork(null);
                }}
                onBackToRoot={() => {
                  setEditingNetwork(null);
                }}
                onUpdate={handlePdfWidgetUpdate}
                onDelete={onSocialNetworkDelete}
                deleteIndex={editingNetwork.index}
              />
            </div>
          </>
        )}

        {/* Information Social Popup - Edit Mode */}
        {editingNetwork &&
          (!pdfIconId || editingNetwork.icon !== pdfIconId) && (
            <InformationSocialPopup
              selectedSocialMedia={{
                icon: editingNetwork.icon,
                name: editingNetwork.name,
                image: editingNetwork.image,
              }}
              initialUrl={editingNetwork.url}
              editingIndex={editingNetwork.index}
              isEditMode={true}
              onBackToCard={() => {
                setEditingNetwork(null);
              }}
              onBackToRoot={() => {
                setEditingNetwork(null);
              }}
              onWidgetAdded={handleSocialNetworkUpdate}
              onDeleteSocialNetwork={handleSocialNetworkDelete}
            />
          )}

        {/* Update Package Popup */}
        {isUpdatePackagePopupOpen && (
          <>
            <Overlay
              isOpen={isUpdatePackagePopupOpen}
              onClose={() => setIsUpdatePackagePopupOpen(false)}
            />
            <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-[400px] -translate-x-1/2 -translate-y-1/2 px-4">
              <PopupUpdatePackage
                onClose={() => setIsUpdatePackagePopupOpen(false)}
              />
            </div>
          </>
        )}
      </div>

      {/* Left right chevron */}
      {/* <div className="mx-auto mb-16 flex w-fit items-center gap-2 rounded-full bg-darkGrape/50 p-1 sm:mb-0">
        <button className="flex size-7 items-center justify-center rounded-full">
          <img src={Right} alt="Right" className="size-3" />
        </button>
        <button className="flex size-7 items-center justify-center rounded-full">
          <img src={Cheveron} alt="cheveron" className="size-3" />
        </button>
      </div> */}
    </div>
  );
};

export default Profil;
