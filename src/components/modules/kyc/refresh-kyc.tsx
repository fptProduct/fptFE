import { useEffect, useState } from "react";

import { Loading } from "@/components/common/loading";

import useHandleError from "@/hooks/use-handle-error";
import { KycActions } from "@/services/kyc/actions";
import { useUserStores } from "@/services/user/stores";

const RefreshKyc = () => {
  const { user } = useUserStores();
  const handleError = useHandleError();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleRequestWithdraw = async () => {
      if (isSubmitting) return;

      try {
        setIsSubmitting(true);
        const res = await KycActions.CreateKyc();
        const accountLink = res.payload?.accountLink;

        if (accountLink) {
          window.location.href = accountLink;
        }
      } catch (error: any) {
        handleError(error);
        setIsSubmitting(false);
      }
    };

    if (user) {
      handleRequestWithdraw();
    }
  }, [user]);

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <Loading />
      <p>Veuillez patienter, votre demande est en cours de traitement</p>
    </div>
  );
};

export default RefreshKyc;
