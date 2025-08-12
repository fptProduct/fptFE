import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import Overlay from "@/components/common/overlay";

import Chaveron from "@/assets/chevron-icon.svg";
import Close from "@/assets/Close.svg";
import { cn } from "@/lib/utils";

import { SOCIAL_NETWORKS } from "./social-networks-data";

interface SocialNetworkPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelect?: (network: { icon: string; name: string; value: string }) => void;
  selectedNetworks?: string[];
}

const searchSchema = z.object({
  search: z.string(),
});

type FormValues = {
  search: string;
};

const SocialNetworkPopup = ({
  isOpen,
  onClose,
  onSelect,
  selectedNetworks = [],
}: SocialNetworkPopupProps) => {
  const { control, watch } = useForm<FormValues>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      search: "",
    },
  });

  const searchQuery = watch("search");

  // Handle body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredNetworks = SOCIAL_NETWORKS.filter((network) =>
    network.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  console.log("isOpen", isOpen);

  return (
    <>
      <Overlay isOpen={isOpen} onClose={() => onClose?.()} />
      <div className="fixed left-1/2 top-1/2 z-50 w-[400px] -translate-x-1/2 -translate-y-1/2">
        {/* Popup Content */}
        <div className="relative w-full rounded-xl bg-darkGrape/50 p-6 backdrop-blur-md">
          {/* Header */}
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-medium text-white">
              Ajouter un réseau social
            </h2>
            <button
              onClick={onClose}
              className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
            >
              <img src={Close} className="size-4" alt="Close" />
            </button>
          </div>

          {/* Search Input */}
          <div className="mb-4">
            <Controller
              name="search"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Rechercher"
                  className="h-[38px] w-full border-none bg-white/5 text-white placeholder:text-gray-400"
                  error={error?.message}
                />
              )}
            />
          </div>

          {/* Social Networks List */}
          <div className="scrollbar-hide flex max-h-[300px] flex-col gap-2 overflow-y-auto">
            {filteredNetworks.map((network) => {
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
