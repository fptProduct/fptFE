import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CloseButton from "@/components/common/close-button";
import Overlay from "@/components/common/overlay";

import Chaveron from "@/assets/chevron-icon.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { searchItems } from "@/utils/filter-search";

import { SOCIAL_NETWORKS } from "./social-networks-data";

interface SocialNetworkPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelect?: (network: { icon: string; name: string; value: string }) => void;
  selectedNetworks?: string[];
}

const SocialNetworkPopup = ({
  isOpen,
  onClose,
  onSelect,
  selectedNetworks = [],
}: SocialNetworkPopupProps) => {
  const { control } = useForm();
  const [search, setSearch] = useState("");

  // Handle body scroll lock
  useLockScroll(!!isOpen);

  if (!isOpen) return null;

  const filteredItems = searchItems(SOCIAL_NETWORKS, search);

  return (
    <>
      <Overlay isOpen={isOpen} onClose={() => onClose?.()} />
      <div className="fixed left-1/2 top-1/2 z-50 w-[400px] -translate-x-1/2 -translate-y-1/2">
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
            {filteredItems.map((network) => {
              const isSelected = selectedNetworks.includes(network.value);
              return (
                <button
                  key={network.value}
                  onClick={() => {
                    onSelect?.(network);
                  }}
                  className={cn(
                    "flex items-center gap-3 rounded-lg p-3 text-left transition-colors",
                    isSelected ? "bg-white/10" : "hover:bg-white/5",
                  )}
                >
                  <div className="text-lavenderGray">
                    <AppIcon
                      src={network.icon}
                      // alt={network.name}
                      className="size-6"
                    />
                  </div>
                  <span className="text-white">{network.name}</span>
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
