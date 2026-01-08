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

import WithdrawPopup from "../Sponsorship/withdraw-popup";

interface WalletCardMesClientProps {
  totalAmountInProgressCommission: number;
}

const WalletCardMesClient = ({
  totalAmountInProgressCommission,
}: WalletCardMesClientProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showWithdrawPopup, setShowWithdrawPopup] = useState(false);
  const [isWithdrawLoading, setIsWithdrawLoading] = useState(false);

  const handleError = useHandleError();
  const { user } = useUserStores();
  const [wallet, setWallet] = useState(0);

  const canRequestWithdrawal =
    user?.kycStatus === "PENDING" || user?.kycStatus === "REJECTED";

  const handleCloseWithdrawPopup = () => {
    if (!isWithdrawLoading) {
      setShowWithdrawPopup(false);
    }
  };

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const res = await UserActions.GetWallet();
        setWallet(res.payload.wallet);
      } catch (error: any) {
        handleError(error);
      }
    };

    fetchWallet();
  }, []);

  const onSuccess = () => {
    console.log("onSuccess");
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

  return (
    <CardGradient className="my-[30px] rounded-[22px] p-3">
      <p className="mb-2 flex items-center gap-[6px] text-base font-semibold text-lavenderGray">
        <AppIcon src="/assets/wallet-icon.svg#id" width={16} height={16} />
        Mes commissions
      </p>
      <div className="ms:gap-[10px] mt-2 grid grid-cols-1 gap-0 md:grid-cols-2">
        <div className="flex-1 p-3 text-white">
          <div className="flex items-center gap-1 text-xs font-medium">
            <p>Solde disponible</p>
          </div>
          <p className="mt-1 text-[35px] font-semibold leading-none">
            {formatEuroIntl(wallet)}€
          </p>
        </div>

        <div className="flex-1 p-3 text-Green">
          <p className="text-xs font-medium">Total des gains</p>
          <p className="mt-1 text-[35px] font-semibold leading-none">
            {formatEuroIntl(totalAmountInProgressCommission)}€
          </p>
        </div>
      </div>
      <CommonButton
        className="mt-3 h-[38px] w-full"
        onClick={handleRequestWithdraw}
        disabled={isSubmitting || isWithdrawLoading}
      >
        <span className="text-base">Virement</span>
      </CommonButton>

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

export default WalletCardMesClient;
