import { useEffect, useState } from "react";

import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { IconActions } from "@/services/icon/actions";
import { Icon } from "@/services/icon/types";
import { useMembershipStore } from "@/services/membership/stores";

import SocialMediaItem from "./social-media-item";

interface SocialMediaProps {
  selected: Icon[];
  setSelected: (selected: Icon[]) => void;
  onNext: () => void;
}
const SocialMedia = ({ selected, setSelected, onNext }: SocialMediaProps) => {
  const handleError = useHandleError();
  const [socialMedia, setSocialMedia] = useState<Icon[]>([]);

  const { tier } = useMembershipStore();

  useEffect(() => {
    const fetchSocialMedia = async () => {
      try {
        const res = await IconActions.GetListIcon();
        setSocialMedia(res.payload);
      } catch (error: any) {
        handleError(error);
      }
    };
    fetchSocialMedia();
  }, []);

  const getMaxSelection = () => {
    if (tier === "FREE") return 2;
    if (tier === "BASIC") return 5;
    if (tier === "PREMIUM") return 10;
    return Infinity;
  };

  const handleSelect = (item: Icon) => {
    const exists = selected.some((s) => s.name === item.name);
    if (exists) {
      setSelected(selected.filter((s) => s.name !== item.name));
    } else {
      const maxSelection = getMaxSelection();
      if (selected.length < maxSelection) {
        setSelected([...selected, item]);
      }
    }
  };

  const isItemDisabled = (item: Icon) => {
    const isSelected = selected.some((s) => s.name === item.name);
    if (isSelected) return false;
    const maxSelection = getMaxSelection();
    return selected.length >= maxSelection;
  };
  return (
    <div className="mx-auto mt-[68px] flex max-w-[572px] flex-col items-center px-[32px] md:mt-[15px] md:px-[12px]">
      <TitleCommon
        title="Où vous suivre ?"
        className="text-center text-[34px] font-bold leading-none md:text-5xl"
      />
      <p className="mt-[10px] text-sm font-medium text-lavenderGray">
        Vous pourrez les modifier à tout moment.
      </p>
      <div className="mt-[30px] flex w-full flex-wrap justify-center gap-[12px]">
        {tier === "PREMIUM" &&
          socialMedia.map((item, index) => {
            const isSelected = selected.some((s) => s.name === item.name);
            const disabled = isItemDisabled(item);
            return (
              <div key={index} onClick={() => !disabled && handleSelect(item)}>
                <SocialMediaItem
                  icon={item.image}
                  name={item.name}
                  className={cn(
                    "cursor-pointer",
                    isSelected && "border-2 border-blueViolet",
                    disabled && "cursor-default opacity-50",
                  )}
                  classNameContent={cn(
                    isSelected && item.name === "Google Agenda" && "text-xs",
                  )}
                />
              </div>
            );
          })}

        {(tier === "FREE" || tier === "BASIC") &&
          socialMedia
            .filter(
              (item) =>
                item.name == "Instagram" ||
                item.name == "Facebook" ||
                item.name == "X" ||
                item.name == "TikTok" ||
                item.name == "LinkedIn" ||
                item.name == "Snapchat" ||
                item.name == "YouTube" ||
                item.name == "Threads" ||
                item.name == "WhatsApp" ||
                item.name == "Discord" ||
                item.name == "Pinterest" ||
                item.name == "Teams" ||
                item.name == "Slack",
            )
            .sort((a, b) => {
              const order = [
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
              return order.indexOf(a.name) - order.indexOf(b.name);
            })
            .map((item, index) => {
              const isSelected = selected.some((s) => s.name === item.name);
              const disabled = isItemDisabled(item);
              return (
                <div
                  key={index}
                  onClick={() => !disabled && handleSelect(item)}
                >
                  <SocialMediaItem
                    icon={item.image}
                    name={item.name}
                    className={cn(
                      "cursor-pointer",
                      isSelected && "border-2 border-blueViolet",
                      disabled && "cursor-default opacity-50",
                    )}
                    classNameContent={cn(
                      isSelected && item.name === "Google Agenda" && "text-xs",
                    )}
                  />
                </div>
              );
            })}
      </div>

      {tier === "FREE" && (
        <p className="mt-[30px] text-sm font-medium text-lavenderGray">
          Abonnement Free · Sélectionner deux liens dans la bio
        </p>
      )}

      {tier === "BASIC" && (
        <p className="mt-[30px] text-sm font-medium text-lavenderGray">
          Abonnement Basic · Sélectionner cinq liens dans la bio
        </p>
      )}

      {tier === "PREMIUM" && (
        <p className="mt-[30px] text-sm font-medium text-lavenderGray">
          Abonnement Premium · Sélectionner jusqu'à dix liens dans la bio
        </p>
      )}

      <CommonButton
        className="mb-10 mt-8 h-[38px] md:mb-0 md:mt-[60px]"
        onClick={onNext}
        disabled={selected.length === 0}
      >
        <span className="text-base">Continuer</span>
      </CommonButton>
    </div>
  );
};

export default SocialMedia;
