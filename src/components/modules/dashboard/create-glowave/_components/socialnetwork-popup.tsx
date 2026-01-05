import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import BaseInput from "@/components/common/base-input";
import CloseButton from "@/components/common/close-button";
import Overlay from "@/components/common/overlay";

import Chaveron from "@/assets/chevron-icon.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { IconActions } from "@/services/icon/actions";
import { Icon } from "@/services/icon/types";
import { handleError } from "@/utils";
import { searchItems } from "@/utils/filter-search";

interface SocialNetworkPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelect?: (network: { icon: string; name: string; image: string }) => void;
  selectedNetworks?: string[];
  tier?: string | null;
}

const SocialNetworkPopup = ({
  isOpen,
  onClose,
  onSelect,
  selectedNetworks = [],
  tier,
}: SocialNetworkPopupProps) => {
  const { control } = useForm();
  const [search, setSearch] = useState("");
  const [icons, setIcons] = useState<Icon[]>([]);

  // Handle body scroll lock
  useLockScroll(!!isOpen);

  // Fetch icons from API
  useEffect(() => {
    const fetchIcons = async () => {
      try {
        const res = await IconActions.GetListIcon();
        setIcons(res.payload);
      } catch (err) {
        handleError(err);
      }
    };

    if (isOpen) {
      fetchIcons();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  let displayIcons = icons;

  if (tier === "FREE" || tier === "BASIC") {
    const allowedNames = [
      "Instagram",
      "Facebook",
      "X",
      "TikTok",
      "LinkedIn",
      "Snapchat",
      "YouTube",
      "Threads",
      "WhatsApp",
      "Discord",
      "Pinterest",
      "Teams",
      "Slack",
    ];

    displayIcons = icons.filter((item) => allowedNames.includes(item.name));

    displayIcons.sort((a, b) => {
      return allowedNames.indexOf(a.name) - allowedNames.indexOf(b.name);
    });
  }

  const filteredItems = searchItems(displayIcons, search);

  return (
    <>
      <Overlay isOpen={isOpen} onClose={() => onClose?.()} />
      <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-[400px] -translate-x-1/2 -translate-y-1/2">
        {/* Popup Content */}
        <div className="relative w-full rounded-xl bg-darkGrape/50 p-6 backdrop-blur-md">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-base font-medium text-white">
              Ajouter un réseau social
            </h2>
            <CloseButton className="card-social" onClose={onClose} />
          </div>

          {/* Search Input */}
          <div className="mb-4">
            <Controller
              name="search"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher"
                  className="h-[38px] w-full border-none bg-white/5 text-white placeholder:text-gray-400"
                  error={error?.message}
                />
              )}
            />
          </div>

          {/* Social Networks List */}
          <div className="flex h-[260px] flex-col gap-2 overflow-auto scrollbar-hide">
            {filteredItems.map((icon) => {
              const isSelected = selectedNetworks.includes(icon._id);
              return (
                <button
                  key={icon._id}
                  onClick={() => {
                    onSelect?.({
                      icon: icon._id,
                      name: icon.name,
                      image: icon.image,
                    });
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-lg p-3 text-left transition-colors",
                    isSelected ? "bg-white/10" : "hover:bg-white/5",
                  )}
                >
                  <div className="text-lavenderGray">
                    <img src={icon.image} className="size-6" />
                  </div>
                  <span className="text-white">{icon.name}</span>
                  <span className="ml-auto">
                    <img src={Chaveron} alt="Chaveron" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default SocialNetworkPopup;
