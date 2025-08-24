import { useEffect, useState } from "react";

import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { IconActions } from "@/services/icon/actions";
import { Icon } from "@/services/icon/types";

import SocialMediaItem from "./social-media-item";

interface SocialMediaProps {
  selected: Icon[];
  setSelected: (selected: Icon[]) => void;
  onNext: () => void;
}
const SocialMedia = ({ selected, setSelected, onNext }: SocialMediaProps) => {
  const handleError = useHandleError();
  const [socialMedia, setSocialMedia] = useState<Icon[]>([]);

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

  const handleSelect = (item: Icon) => {
    const exists = selected.some((s) => s.name === item.name);
    if (exists) {
      setSelected(selected.filter((s) => s.name !== item.name));
    } else {
      setSelected([...selected, item]);
    }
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
        {socialMedia.map((item, index) => (
          <div key={index} onClick={() => handleSelect(item)}>
            <SocialMediaItem
              icon={item.image}
              name={item.name}
              className={cn(
                "cursor-pointer",
                selected.some((s) => s.name === item.name) &&
                  "border-2 border-blueViolet",
              )}
            />
          </div>
        ))}
      </div>
      <ButtonPrimary
        title="Continuer"
        className="mb-10 mt-8 rounded-xl px-5 py-2 md:mb-0 md:mt-[60px]"
        onClick={onNext}
        disabled={selected.length === 0}
      />
    </div>
  );
};

export default SocialMedia;
