import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";
import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { MembershipActions } from "@/services/membership/actions";
import { getPlanConfig } from "@/services/membership/plan-config";
import { getPlanTypeFromPriceId } from "@/services/membership/stores";
import { useMembershipStore } from "@/services/membership/stores";
import {
  PreviewChangeMembershipResponse,
  PreviewChangeProration,
} from "@/services/membership/types";
import { formatEuroIntl } from "@/utils/format-currency";
import { convertDateFormat } from "@/utils/format-date-time";
import { pollMembershipChanges } from "@/utils/membership-polling";

import { PlanType } from "./subscription-pricing";

interface PreviewPopupProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: PlanType;
  pricingPlan: boolean;
  quantity: number;
  stripeDiscount?: {
    paymentType: "MONTHLY" | "YEARLY";
    discount: number;
  }[];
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
  const [isUpdating, setIsUpdating] = useState(false);
  const handleError = useHandleError();
  const navigate = useNavigate();
  const { fetchMembership, expiredAt } = useMembershipStore();

  useEffect(() => {
    if (!isOpen) {
      setPreviewData(null);
      return;
    }

    setPreviewData(null);
    setIsLoading(true);

    const fetchPreviewData = async () => {
      if (!selectedPlan || selectedPlan === "Free") {
        setPreviewData(null);
        setIsLoading(false);
        return;
      }

      try {
        const billingType = pricingPlan ? "yearly" : "monthly";
        const planConfig = getPlanConfig(
          selectedPlan.toLowerCase(),
          billingType,
        );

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

  const handleUpgradeMembership = async () => {
    if (!selectedPlan || selectedPlan === "Free" || !previewData) return;

    setIsUpdating(true);

    try {
      const billingType = pricingPlan ? "yearly" : "monthly";
      const planConfig = getPlanConfig(selectedPlan.toLowerCase(), billingType);

      if (!planConfig) {
        throw new Error("Plan configuration not found");
      }

      const initialMembershipState = useMembershipStore.getState();
      await MembershipActions.UpdateMembership({
        newPriceId: planConfig.priceId,
        newQuantity: quantity,
      });

      await pollMembershipChanges(initialMembershipState, fetchMembership);

      // Show success toast
      toast.success("Abonnement mis à niveau avec succès!");

      // Navigate to billing page
      navigate(`${RouteNames.Billing}?tab=billing`);

      // Close popup on success
      onClose();
    } catch (err: any) {
      handleError(err);
    } finally {
      setIsUpdating(false);
    }
  };

  const getAmountColor = (amount: number) => {
    if (amount < 0) return "text-Green";
    if (amount > 0) return "text-crimsonRed";
    return "text-white";
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={isUpdating ? undefined : onClose}
    >
      <div className="mx-4 w-full max-w-md">
        {/* Popup content */}
        <div
          className="rounded-[18px] border border-darkLavenderGrey bg-darkEggplant p-6"
          onClick={(e) => e.stopPropagation()}
        >
          {isLoading || isUpdating ? (
            <Loading className="py-8" />
          ) : previewData ? (
            <>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-base font-medium text-white">
                  {previewData.payload.total > 0
                    ? "Aperçu de l'abonnement"
                    : "Changement d’abonnement programmé"}
                </h2>
                <CloseButton
                  className={`card-social ${isUpdating ? "pointer-events-none opacity-50" : ""}`}
                  onClose={isUpdating ? undefined : onClose}
                />
              </div>

              {previewData.payload.total > 0 ? (
                <>
                  <p className="text-center text-lg font-semibold text-white">
                    Total à régler aujourd’hui:{" "}
                    <span className="title-gradient">
                      {formatEuroIntl(previewData.payload.total)}€
                    </span>
                  </p>

                  <div className="mt-4">
                    <p className="text-base font-medium text-white">
                      Comment est calculé ce montant ?
                    </p>
                    <div className="mt-2 space-y-2">
                      {previewData.payload.prorations.map(
                        (proration: PreviewChangeProration, index: number) => {
                          const planType = getPlanTypeFromPriceId(
                            proration.priceId,
                          );
                          const planName = planType !== "Free" ? planType : "";
                          const displayText =
                            proration.amount > 0
                              ? "Coût du nouvel abonnement"
                              : "Montant déjà payé sur votre abonnement actuel";
                          return (
                            <div key={index} className="text-lavenderGray">
                              <p className="mt-1 text-sm font-medium">
                                {displayText} ({proration.quantity} GloWave{" "}
                                {planName || ""})
                              </p>
                              <p className="text-sm text-white">
                                Ajusté au prorata jusqu'à votre date de
                                renouvellement :
                              </p>
                              <p
                                className={`text-lg font-bold ${getAmountColor(
                                  proration.amount,
                                )}`}
                              >
                                {formatEuroIntl(proration.amount)} €
                              </p>
                            </div>
                          );
                        },
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-3 text-sm text-lavenderGray">
                  <p>
                    Votre demande de modification a bien été prise en compte.
                  </p>
                  <p>
                    Vous conservez{" "}
                    <span className="font-semibold">
                      votre abonnement actuel
                    </span>{" "}
                    jusqu’à la fin de votre période en cours.
                  </p>
                  <p>
                    Le nouveau tarif et les nouvelles fonctionnalités seront{" "}
                    <span className="font-semibold">
                      appliqués automatiquement à partir du{" "}
                      <span className="text-Green">
                        {expiredAt
                          ? convertDateFormat(expiredAt)
                          : "maintenant"}
                      </span>
                    </span>
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3">
                <CommonButton
                  variant="primary"
                  className="w-full"
                  onClick={handleUpgradeMembership}
                  disabled={isUpdating}
                >
                  {isUpdating
                    ? "Mise à niveau..."
                    : "Mettre à niveau maintenant"}
                </CommonButton>
                <CommonButton
                  variant="secondary"
                  className="w-full"
                  onClick={isUpdating ? undefined : onClose}
                  disabled={isUpdating}
                >
                  Annuler
                </CommonButton>
              </div>
            </>
          ) : (
            <p></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewPopup;
