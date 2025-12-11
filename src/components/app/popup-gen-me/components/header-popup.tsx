import { Progress } from "@/components/ui/progress";

interface HeaderPopupProps {
  progressValue: number;
  onNext: () => void;
  onBack: () => void;
  canGoBack: boolean;
  canGoNext: boolean;
}
const HeaderPopup = ({
  progressValue,
  onNext,
  onBack,
  canGoBack,
  canGoNext,
}: HeaderPopupProps) => {
  return (
    <div className="flex items-center justify-between border px-[15px] py-7 md:border-none">
      <span
        className="cursor-pointer text-sm font-medium text-lavenderGray"
        style={{
          visibility: canGoBack ? "visible" : "hidden",
          pointerEvents: canGoBack ? "auto" : "none",
        }}
        onClick={canGoBack ? onBack : undefined}
      >
        Retour
      </span>
      <div className="w-[120px] translate-y-[73px] self-center md:translate-y-0">
        <Progress
          value={progressValue}
          className="h-1 w-full self-center rounded-[10px]"
        />
      </div>
      <span
        className="cursor-pointer text-sm font-medium text-lavenderGray"
        style={{
          visibility: canGoNext ? "visible" : "hidden",
          pointerEvents: canGoNext ? "auto" : "none",
        }}
        onClick={canGoNext ? onNext : undefined}
      >
        Passer
      </span>
    </div>
  );
};

export default HeaderPopup;
