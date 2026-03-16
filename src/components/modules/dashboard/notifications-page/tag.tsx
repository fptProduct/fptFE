import AppIcon from "@/components/app/app-icon";

interface TagProps {
  quantity: number;
}
const Tag = ({ quantity }: TagProps) => {
  return (
    <div className="flex h-6 w-max items-center gap-[6px] rounded-2xl border border-[#FFFFFF40] bg-darkPurple px-2 py-[5px]">
      <AppIcon src="/assets/logo.svg#id" width={16} height={16} />
      <span className="text-sm font-medium text-lavenderGray">
        {quantity} GloWave {quantity === 1 ? "Profile" : "Profiles"}
      </span>
    </div>
  );
};

export default Tag;
