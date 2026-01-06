import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import SubscriptionCheckoutPopup from "@/components/app/popup-subcription/components/subscription-checkout-popup";
import CommonButton from "@/components/common/button";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { MembershipActions } from "@/services/membership/actions";
import { GetBillingInfoResponse } from "@/services/membership/types";
import { UserActions } from "@/services/user/actions";
import { DeliveryAddress } from "@/services/user/types";

import AddAddressPopup from "./add-address-popup";
import AddressItem from "./address-item";
// import BillingInformationPopup from "./billing-information-popup";
import CardBilling from "./card-billing";

const ModifyBilling = () => {
  const handleError = useHandleError();
  const navigate = useNavigate();

  const [isOpenAddAddressPopup, setIsOpenAddAddressPopup] = useState(false);
  const [idAddess, setIdAddess] = useState("");
  const [isOpenPaymentPopup, setIsOpenPaymentPopup] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  // const [isOpenBillingInfoPopup, setIsOpenBillingInfoPopup] = useState(false);

  const [listDeliveryAddress, setListDeliveryAddress] = useState<
    DeliveryAddress[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [billingData, setBillingData] = useState<
    GetBillingInfoResponse["payload"] | null
  >(null);
  const [isLoadingBillingInfo, setIsLoadingBillingInfo] = useState(false);

  const fetchDeliveryAddress = async () => {
    try {
      setIsLoading(true);
      const res = await UserActions.GetDeliveryAddress();
      setListDeliveryAddress(res.payload.data);
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchBillingInfo = async () => {
    try {
      setIsLoadingBillingInfo(true);
      const res = await MembershipActions.GetBillingInfo();
      setBillingData(res.payload);
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoadingBillingInfo(false);
    }
  };

  const handleModifyBillingInfo = async () => {
    try {
      setIsLoadingBillingInfo(true);
      const res = await MembershipActions.GetBillingInfoByUrl();
      if (res.payload?.url) {
        window.open(res.payload.url, "_blank");
      }
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoadingBillingInfo(false);
    }
  };

  useEffect(() => {
    fetchDeliveryAddress();
    fetchBillingInfo();
  }, []);

  return (
    <div className="mx-auto max-w-[560px]">
      <div className="space-y-3">
        <CardBilling
          title="Mode de paiement"
          desc="Changez votre mode de paiement"
          icon="/assets/wallet-icon.svg#id"
          onClick={() => setIsOpenPaymentPopup(true)}
          disabled={!billingData}
        />
        <CardBilling
          title="Information de facturation"
          desc={
            billingData
              ? `************${
                  billingData.type === "card"
                    ? billingData.card?.last4 || ""
                    : billingData.sepa_debit?.last4 || ""
                }`
              : ""
          }
          icon="/assets/sheet-icon.svg#id"
          type="modify"
          onClick={handleModifyBillingInfo}
          disabled={!billingData || isLoadingBillingInfo}
        />
        <CardBilling
          title="Factures"
          desc="Voir les factures"
          icon="/assets/sheet-icon.svg#id"
          type="see"
          onClick={() => navigate(RouteNames.Invoices)}
        />
      </div>
      <div className="mt-[30px] flex items-center justify-between">
        <p className="text-base font-medium text-lavenderGray">
          Adresse de livraison
        </p>
        <CommonButton
          variant="secondary"
          className="flex gap-1"
          onClick={() => {
            setIsOpenAddAddressPopup(true);
            setIdAddess("");
          }}
        >
          <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
          <span className="text-base">Ajouter</span>
        </CommonButton>
      </div>
      <div className="mb-[100px] mt-[30px] grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        {isLoading && <Loading className="col-span-2" />}
        {listDeliveryAddress.map((address) => (
          <AddressItem
            key={address._id}
            address={address}
            setIdAddess={setIdAddess}
            setIsOpenAddAddressPopup={setIsOpenAddAddressPopup}
            fetchDeliveryAddress={fetchDeliveryAddress}
          />
        ))}
      </div>

      <>
        <Overlay
          isOpen={isOpenAddAddressPopup}
          onClose={() => setIsOpenAddAddressPopup(false)}
        />
        <AddAddressPopup
          className="fixed left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
          isOpen={isOpenAddAddressPopup}
          onClose={() => setIsOpenAddAddressPopup(false)}
          id={idAddess}
          fetchDeliveryAddress={fetchDeliveryAddress}
        />
      </>

      {/* Payment popup */}
      <>
        <Overlay
          isOpen={isOpenPaymentPopup}
          onClose={() => setIsOpenPaymentPopup(false)}
        />
        {isProcessingPayment && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <Loading />
          </div>
        )}
        {isOpenPaymentPopup && (
          <div className="fixed left-1/2 top-1/2 z-40 w-full max-w-[520px] -translate-x-1/2 -translate-y-1/2 px-4">
            <SubscriptionCheckoutPopup
              onSuccess={() => {
                setIsOpenPaymentPopup(false);
                fetchBillingInfo();
              }}
              onNavigateBack={() => setIsOpenPaymentPopup(false)}
              onLoadingChange={setIsProcessingPayment}
            />
          </div>
        )}
      </>

      {/* Billing Information popup - Commented out, now using Stripe URL redirect */}
      {/* <>
        <Overlay
          isOpen={isOpenBillingInfoPopup}
          onClose={() => setIsOpenBillingInfoPopup(false)}
        />
        {isOpenBillingInfoPopup && (
          <div className="fixed left-1/2 top-1/2 z-40 w-full -translate-x-1/2 -translate-y-1/2 px-4">
            <BillingInformationPopup
              isOpen={isOpenBillingInfoPopup}
              onClose={() => setIsOpenBillingInfoPopup(false)}
              billingData={billingData}
              isLoading={isLoadingBillingInfo}
            />
          </div>
        )}
      </> */}
    </div>
  );
};

export default ModifyBilling;
