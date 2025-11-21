import { useEffect, useState } from "react";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { formatEuroIntl } from "@/utils/format-currency";

const WalletCard = () => {
  const handleError = useHandleError();
  const [wallet, setWallet] = useState(0);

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
  return (
    <CardGradient className="my-[30px] rounded-[18px] p-3">
      {/* Header */}
      <p className="mb-2 flex items-center gap-[6px] text-base font-semibold text-lavenderGray">
        <AppIcon src="/assets/wallet-icon.svg#id" width={16} height={16} />
        Ma cagnotte
      </p>

      {/* Amount */}
      <div className="flex flex-col items-start justify-between md:flex-row md:items-center">
        <p className="text-[35px] font-semibold leading-[30.2px]">
          €{formatEuroIntl(wallet)}
        </p>
        <CommonButton
          variant="primary"
          className="mt-6 w-full md:mt-0 md:w-[263px]"
        >
          Demander un retrait
        </CommonButton>
      </div>
    </CardGradient>
  );
};

export default WalletCard;
