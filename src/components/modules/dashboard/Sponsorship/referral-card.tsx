import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";

import { useUserStores } from "@/services/user/stores";

const URL_REFERRAL = window.location.origin;

const ReferralCard = () => {
  const { user } = useUserStores.getState();

  return (
    <div className="input-border mb-[30px] rounded-[18px] border bg-glassWhite p-3">
      {/* Header */}
      <h2 className="text-base font-semibold text-white">
        Parrainez et gagnez de l'argent !
      </h2>
      <p className="mb-3 text-sm font-medium text-lavenderGray">
        Invitez des personnes à rejoindre l'application grâce à votre lien de
        parrainage.
        <br />
        Chaque nouvel utilisateur qui souscrit à une formule via votre lien vous
        rapporte une récompense sur son premier paiement.
      </p>

      {/* Rewards */}
      <div className="mb-[15px] grid grid-cols-1 gap-[13px] md:grid-cols-2">
        {/* Reward 1 */}
        <div className="card-border-5 relative overflow-hidden rounded-xl bg-Graphite p-3">
          <div className="pointer-events-none absolute left-0 top-[40%] z-20 h-[60px] w-full -translate-y-1/2 bg-[linear-gradient(90deg,_rgba(141,59,255,0)_0%,_rgba(141,59,255,0.2)_50%,_rgba(141,59,255,0)_100%)] blur-[10px]"></div>

          <div className="background-card-2 relative z-10 mx-auto flex w-max items-center rounded-[32px] px-[10px] py-1">
            <span className="gradient-text text-xs font-medium">
              Abonnement mensuel
            </span>
          </div>

          <div className="my-3 flex items-start justify-center">
            <span className="gradient-text-2 text-[35px] font-semibold leading-[30.2px]">
              -50
            </span>
            <span className="gradient-text-2 text-base font-medium">%*</span>
          </div>

          <p className="text-center text-sm font-medium text-lavenderGray">
            Offerts à votre filleul et 50 % crédité dans votre cagnotte
          </p>
        </div>

        {/* Reward 2 */}
        <div className="card-border-5 relative overflow-hidden rounded-xl bg-Graphite p-3">
          <div className="pointer-events-none absolute left-0 top-[40%] z-20 h-[60px] w-full -translate-y-1/2 bg-[linear-gradient(90deg,_rgba(141,59,255,0)_0%,_rgba(141,59,255,0.2)_50%,_rgba(141,59,255,0)_100%)] blur-[10px]"></div>

          <div className="background-card-2 relative z-10 mx-auto flex w-max items-center rounded-[32px] px-[10px] py-1">
            <span className="gradient-text text-xs font-medium">
              Abonnement annuel
            </span>
          </div>

          <div className="my-3 flex items-start justify-center">
            <span className="gradient-text-2 text-[35px] font-semibold leading-[30.2px]">
              -20
            </span>
            <span className="gradient-text-2 text-base font-medium">%*</span>
          </div>

          <p className="text-center text-sm font-medium text-lavenderGray">
            Offerts à votre filleul et 20 % crédité dans votre cagnotte
          </p>
        </div>
      </div>

      {/* Referral link box */}
      <div className="card-border-5 rounded-xl bg-glassWhite px-3 py-[10px]">
        <p className="text-base font-medium">Mon lien à partager</p>
        <div className="mt-3 flex items-center gap-[10px]">
          <div className="input-border input-gradient flex h-[35px] flex-1 items-center justify-between rounded-xl border px-3 py-2">
            <p className="line-clamp-1 flex-1 break-all text-sm font-medium">
              {`${URL_REFERRAL}/dashboard?referralCode=${user!.referralCode}`}
            </p>
            <div
              className="cursor-pointer"
              onClick={() => {
                navigator.clipboard.writeText(
                  `${URL_REFERRAL}/dashboard?referralCode=${user!.referralCode}`,
                );
                toast.success("Lien copié");
              }}
            >
              <AppIcon src="/assets/copy-icon.svg#id" width={18} height={18} />
            </div>
          </div>
          <CommonButton>
            <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
            <p className="text-base font-normal">Inviter</p>
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default ReferralCard;
