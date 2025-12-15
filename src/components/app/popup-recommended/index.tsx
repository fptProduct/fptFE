import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";
import { Checkbox } from "@/components/ui/checkbox";

interface PopupRecommendedProps {
  onRecommended: () => void;
  acceptNotification: boolean;
  setAcceptNotification: (acceptNotification: boolean) => void;
}

const PopupRecommended = ({
  onRecommended,
  acceptNotification,
  setAcceptNotification,
}: PopupRecommendedProps) => {
  return (
    <div className="mx-auto max-w-[460px] px-[11px] py-[30px]">
      <TitleCommon
        title="Recommandé pour un usage optimal"
        className="h-[111px] text-5xl font-bold leading-[52px]"
      />
      <div className="input-border mx-auto mt-[30px] flex w-full gap-3 rounded-[18px] border bg-glassWhite p-3 sm:w-[400px]">
        <Checkbox
          className="mt-1 border-lavenderGray"
          checked={acceptNotification}
          onCheckedChange={setAcceptNotification}
        />
        <div className="space-y-6">
          <p className="text-sm font-bold text-lavenderGray">
            Indispensable pour bien utiliser votre GloWave. Recevez les
            informations essentielles : nouveautés, suivi parrainages, alertes
            prospects.
          </p>
          <p className="text-sm font-bold text-lavenderGray">
            Cochez cette case pour une expérience fluide et complète
            <span className="text-sm font-extrabold text-lavenderGray">
              (Recommandé)
            </span>
            .
          </p>
        </div>
      </div>
      <CommonButton
        variant="primary"
        className="mx-auto mt-[30px] block h-[38px] w-full sm:w-[400px]"
        // disabled={!isChecked}
        onClick={onRecommended}
      >
        <span className="text-base">Continuer</span>
      </CommonButton>
    </div>
  );
};

export default PopupRecommended;
