import toast from "react-hot-toast";

import { useUserStores } from "@/services/user/stores";

export const handleCopyReferralLink = () => {
  const { user } = useUserStores.getState();
  const URL_REFERRAL = window.location.origin;
  const referralLink = `${URL_REFERRAL}/dashboard?referralCode=${user!.referralCode}`;
  navigator.clipboard.writeText(referralLink);
  toast.success("Lien copié !");
};
