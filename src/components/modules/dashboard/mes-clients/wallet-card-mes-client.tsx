import { useEffect, useState } from "react";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import CardGradient from "@/components/common/card-gradient";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { formatEuroIntl } from "@/utils/format-currency";

interface WalletCardMesClientProps {
  totalAmountInProgressCommission: number;
}

const WalletCardMesClient = ({
  totalAmountInProgressCommission,
}: WalletCardMesClientProps) => {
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
      <CommonButton className="mt-3 h-[38px] w-full" onClick={() => {}}>
        <span className="text-base">Virement</span>
      </CommonButton>
    </CardGradient>
  );
};

export default WalletCardMesClient;
