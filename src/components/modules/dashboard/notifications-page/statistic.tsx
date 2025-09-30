import AppIcon from "@/components/app/app-icon";

interface StatisticProps {
  icon: string;
  quantity: number;
  unit?: string;
}
const Statistic = ({ icon, quantity, unit }: StatisticProps) => {
  return (
    <div className="flex items-center gap-[1.5px]">
      <AppIcon src={icon} width={16} height={16} />
      <span className="text-sm font-medium text-lavenderGray">
        {quantity} {unit}
      </span>
    </div>
  );
};

export default Statistic;
