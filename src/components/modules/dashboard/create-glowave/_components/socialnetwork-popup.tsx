import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import BaseInput from "@/components/common/base-input";

import Close from "@/assets/Close.svg";

import { SOCIAL_NETWORKS } from "./social-networks-data";

interface SocialNetworkPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  onSelect?: (network: string) => void;
  selectedNetworks?: string[];
}

const searchSchema = z.object({
  search: z.string(),
});

type FormValues = {
  search: string;
};

const SocialNetworkPopup = ({
  isOpen = false,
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Popup Content */}
      <div className="relative w-full max-w-[400px] rounded-xl bg-darkGrape/50 p-6 backdrop-blur-md">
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
                  onSelect?.(network.value);
                }}
                className={`flex items-center gap-3 rounded-lg p-3 text-left transition-colors ${
                  isSelected ? "bg-white/10" : "hover:bg-white/5"
                }`}
              >
                <img src={network.icon} alt={network.name} className="size-6" />
                <span className="text-white">{network.name}</span>
                <span className="ml-auto">
                  {isSelected ? (
                    <svg
                      className="size-6 text-lightIndigo"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="size-6 text-gray-400"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SocialNetworkPopup;
