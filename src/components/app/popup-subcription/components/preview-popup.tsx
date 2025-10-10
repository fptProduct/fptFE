import { useEffect, useState } from "react";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";
import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
import { MembershipActions } from "@/services/membership/actions";
import { getPlanConfig } from "@/services/membership/plan-config";
import {
  PreviewChangeMembershipResponse,
  PreviewChangeProration,
} from "@/services/membership/types";
import { formatCurrency } from "@/utils/format-currency";

import { PlanType } from "./subscription-pricing";

interface PreviewPopupProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: PlanType;
  pricingPlan: boolean;
  quantity: number;
}

const PreviewPopup = ({
  isOpen,
  onClose,
  selectedPlan,
  pricingPlan,
  quantity,
}: PreviewPopupProps) => {
  const [previewData, setPreviewData] =
    useState<PreviewChangeMembershipResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const handleError = useHandleError();

  useEffect(() => {
    if (!isOpen) return;

    const fetchPreviewData = async () => {
      if (!selectedPlan || selectedPlan === "free") {
        setPreviewData(null);
        return;
      }

      setIsLoading(true);

      try {
        const billingType = pricingPlan ? "yearly" : "monthly";
        const planConfig = getPlanConfig(selectedPlan, billingType);

        if (!planConfig) {
          throw new Error("Plan configuration not found");
        }

        const res = await MembershipActions.PreviewChangeMembership({
          newPriceId: planConfig.priceId,
          newQuantity: quantity,
        });

        setPreviewData(res);
      } catch (err: any) {
        handleError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPreviewData();
  }, [isOpen, selectedPlan, pricingPlan, quantity]);

  const getAmountColor = (amount: number) => {
    if (amount < 0) return "text-red-400";
    if (amount > 0) return "text-green-400";
    return "text-white";
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={onClose}
    >
      <div className="mx-4 w-full max-w-md">
        {/* Popup content */}
        <div
          className="rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-6"
          onClick={(e) => e.stopPropagation()}
        >
          {isLoading ? (
            <Loading className="py-8" />
          ) : previewData ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-base font-medium text-white">
                  Aperçu de l'abonnement
                </h2>
                <CloseButton className="card-social" onClose={onClose} />
              </div>

              <p className="text-center text-lg font-semibold text-white">
                Total:{" "}
                {formatCurrency({
                  value: previewData.payload.total,
                  currency: previewData.payload.currency,
                  isPrefix: false,
                  isWithoutSpace: false,
                  options: {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  },
                })}
              </p>

              <div className="mt-4">
                <p className="text-base font-medium text-white">Proportions:</p>
                <div className="mt-2 space-y-2">
                  {previewData.payload.prorations.map(
                    (proration: PreviewChangeProration, index: number) => (
                      <div key={index} className="text-lavenderGray">
                        <p className="mt-1 text-sm font-medium">
                          {proration.description}
                        </p>
                        <p
                          className={`text-lg font-bold ${getAmountColor(
                            proration.amount,
                          )}`}
                        >
                          {formatCurrency({
                            value: proration.amount,
                            currency: previewData.payload.currency,
                            isPrefix: false,
                            isWithoutSpace: false,
                            options: {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            },
                          })}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <CommonButton variant="primary" className="w-full">
                  Mettre à niveau maintenant
                </CommonButton>
                <CommonButton
                  variant="secondary"
                  className="w-full"
                  onClick={onClose}
                >
                  Annuler
                </CommonButton>
              </div>
            </>
          ) : (
            <div className="text-center">
              <p className="text-white">Aucune donnée d'aperçu disponible</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewPopup;
