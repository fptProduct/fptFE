import CardBilling from "./card-billing";

const ModifyBilling = () => {
  return (
    <div className="mx-auto max-w-[560px]">
      <div className="space-y-3">
        <CardBilling
          title="Mode de paiement"
          desc="Changez votre mode de paiement"
          icon="/assets/wallet-icon.svg#id"
        />
        <CardBilling
          title="Information de facturation"
          desc="s.miralles@glowave.com"
          icon="/assets/sheet-icon.svg#id"
        />
        <CardBilling
          title="Factures"
          desc="Voir les factures"
          icon="/assets/sheet-icon.svg#id"
          type="see"
        />
      </div>
      {/* <div className="mt-[30px] flex items-center justify-between">
        <p className="text-base font-medium text-lavenderGray">
          Adresse de livraison
        </p>
        <CommonButton variant="secondary" className="flex gap-1">
          <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
          <span className="text-base">Ajouter</span>
        </CommonButton>
      </div> */}
    </div>
  );
};

export default ModifyBilling;
