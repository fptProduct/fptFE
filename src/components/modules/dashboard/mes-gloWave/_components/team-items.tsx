import toast from "react-hot-toast";

import CommonButton from "@/components/common/button";
import CardNotification from "@/components/common/card-notification";

import Pen from "@/assets/pen-icon.svg";
import Save from "@/assets/save.svg";

import Tag from "../../notifications-page/tag";

export interface TeamCardProps {
  name: string;
  count: number;
  id: string;
}

const TeamCard = ({ name, count, id }: TeamCardProps) => {
  return (
    <CardNotification shadow>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-medium text-white">{name}</h3>
          </div>

          {/* <div className="absolute right-2 top-2 md:right-4 md:top-4">
            <InputCheckbox
              checked={isChecked}
              onChange={setIsChecked}
              size="md"
            />
          </div> */}
        </div>

        <div className="flex items-center gap-3">
          <Tag quantity={count} />
          <div
            className="relative z-10 flex cursor-pointer gap-1"
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(id);
              toast.success("ID copié");
            }}
          >
            <p className="text-xs text-lavenderGray">{id}</p>
            <img src={Save} alt="save" className="size-[14px]" />
          </div>
        </div>

        <div className="relative">
          <CommonButton variant="secondary" className="mt-3 w-full">
            <img src={Pen} alt="pen" />
            <p className="text-base">Modifier</p>
          </CommonButton>
        </div>
      </div>
    </CardNotification>
  );
};

export default TeamCard;
