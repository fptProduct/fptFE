import { Checkbox } from "@/components/ui/checkbox";

interface CheckProps {
  title: string;
}
const Check = ({ title }: CheckProps) => {
  return (
    <div className="flex items-center justify-between px-2 py-[6px]">
      <span className="text-sm font-medium">{title}</span>
      <Checkbox className="mt-1 size-[18px] rounded-[5px] bg-black" />
    </div>
  );
};

export default Check;
