import AppIcon from "@/components/app/app-icon";

interface ChoiceProps {
  icon: string;
  title: string;
  desc: string;
  onClick?: () => void;
}
const Choice = ({ icon, title, desc, onClick }: ChoiceProps) => {
  return (
    <div
      className="flex w-full cursor-pointer items-center gap-[15px]"
      onClick={onClick}
    >
      <div className="flex size-[60px] items-center justify-center rounded-[9px] bg-charcoalPurple">
        <AppIcon src={icon} width={32} height={32} />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-base font-medium">{title}</p>
        <span className="mt-1 text-sm font-medium text-lavenderGray">
          {desc}
        </span>
      </div>

      <div>
        <AppIcon src="/src/assets/chevron-icon.svg" width={7} height={14} />
      </div>
    </div>
  );
};

export default Choice;
