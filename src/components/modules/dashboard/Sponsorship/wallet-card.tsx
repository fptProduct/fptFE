import { useEffect, useState } from "react";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { KycActions } from "@/services/kyc/actions";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import { formatEuroIntl } from "@/utils/format-currency";

import WithdrawPopup from "./withdraw-popup";

interface WalletCardProps {
  fetchReferralCommissionList: () => void;
}
const WalletCard = ({ fetchReferralCommissionList }: WalletCardProps) => {
  const handleError = useHandleError();
  const [wallet, setWallet] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWithdrawPopup, setShowWithdrawPopup] = useState(false);
  const { user } = useUserStores();
  const [isWithdrawLoading, setIsWithdrawLoading] = useState(false);

  const canRequestWithdrawal =
    user?.kycStatus === "PENDING" || user?.kycStatus === "REJECTED";

  const handleCloseWithdrawPopup = () => {
    if (!isWithdrawLoading) {
      setShowWithdrawPopup(false);
    }
  };

  const handleRequestWithdraw = async () => {
    if (isSubmitting) return;

    if (canRequestWithdrawal) {
      try {
        setIsSubmitting(true);
        const res = await KycActions.CreateKyc();
        const accountLink = res.payload?.accountLink;

        if (accountLink) {
          window.open(accountLink, "_blank", "noopener,noreferrer");
        }
      } catch (error: any) {
        handleError(error);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setShowWithdrawPopup(true);
    }
  };

  const onExpressDashboardLink = async () => {
    if (isWithdrawLoading) return;

    try {
      setIsWithdrawLoading(true);
      const res = await KycActions.ExpressDashboardLink();
      const loginLink = res.payload?.loginLink;

      if (loginLink) {
        window.open(loginLink, "_blank", "noopener,noreferrer");
      }
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsWithdrawLoading(false);
    }
  };

  const fetchWallet = async () => {
    try {
      const res = await UserActions.GetWallet();
      setWallet(res.payload.wallet);
    } catch (error: any) {
      handleError(error);
    }
  };

  const onSuccess = () => {
    fetchWallet();
    fetchReferralCommissionList();
  };

  useEffect(() => {
    fetchWallet();
  }, []);
  return (
    <CardGradient className="my-[30px] rounded-[18px] p-3">
      {/* Header */}
      <p className="mb-2 flex items-center gap-[6px] text-base font-semibold text-lavenderGray">
        <AppIcon src="/assets/wallet-icon.svg#id" width={16} height={16} />
        Ma cagnotte
      </p>

      {/* Amount */}
      <div className="">
        <p className="mb-3 text-[35px] font-semibold leading-[30.2px] md:mb-6">
          €{formatEuroIntl(wallet)}
        </p>

        <div className="flex flex-col items-start justify-between gap-[10px] md:flex-row md:items-center md:gap-0">
          <CommonButton
            onClick={onExpressDashboardLink}
            variant="primary"
            className="w-full md:w-[263px]"
            disabled={isWithdrawLoading || isSubmitting}
          >
            {isWithdrawLoading ? "En cours..." : "Utiliser dans GloWave"}
          </CommonButton>

          <CommonButton
            onClick={handleRequestWithdraw}
            variant="secondary"
            className="w-full md:w-[263px]"
            disabled={isSubmitting || isWithdrawLoading}
          >
            {isSubmitting ? "En cours..." : "Demander un retrait"}
          </CommonButton>
        </div>
      </div>

      {/* Withdraw Popup */}
      {showWithdrawPopup && (
        <Overlay isOpen={showWithdrawPopup} onClose={handleCloseWithdrawPopup}>
          <div
            className="background-calendar filter-blur relative z-10 w-full max-w-md rounded-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <WithdrawPopup
              onSuccess={onSuccess}
              onClose={handleCloseWithdrawPopup}
              onLoadingChange={setIsWithdrawLoading}
            />
          </div>
        </Overlay>
      )}
    </CardGradient>
  );
};

export default WalletCard;
