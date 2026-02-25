import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import { Loading, Spinner } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import { RadioGroup } from "@/components/ui/radio-group";

import useHandleError from "@/hooks/use-handle-error";
import useLockScroll from "@/hooks/use-lock-scroll";
import { RouteNames } from "@/services/app/route-names";
import { UserActions } from "@/services/user/actions";
import type { DeliveryAddress } from "@/services/user/types";

import AddAddressPopup from "../../account/billing-page/add-address-popup";
import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import AddressSelection from "./address-selection";
import CartItem from "./cart-item";
import OrderSummary from "./order-summary";
import PaymentMethod, { PaymentMethodRef } from "./payment-method";
import ProgressBar from "./progress-bar";
import { useCartData } from "./use-cart-data";
import { useDeleteCart } from "./use-delete-cart";
import { useUpdateCartQuantity } from "./use-update-cart-quantity";

interface Address {
  id: string;
  name: string;
  address: string;
  isDefault?: boolean;
  companyName?: string;
  additionalAddress?: string;
  city?: string;
  country?: string;
  postalCode?: string;
}

const AddressPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const navigate = useNavigate();
  const location = useLocation();
  const handleError = useHandleError();

  const { items, setItems, getCart } = useCartData();
  const { updateQuantity } = useUpdateCartQuantity(setItems);
  const { deleteCart } = useDeleteCart(setItems);

  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [isOpenAddAddressPopup, setIsOpenAddAddressPopup] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loadingAddresses, setLoadingAddresses] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [cartChecked, setCartChecked] = useState(false);

  const paymentRef = useRef<PaymentMethodRef | null>(null);

  const handleOpenPopup = () => {
    setIsOpenAddAddressPopup(true);
  };

  // get adđress API
  const fetchDeliveryAddress = useCallback(async () => {
    setLoadingAddresses(true);
    try {
      const res = await UserActions.GetDeliveryAddress();
      const addressList: DeliveryAddress[] = res.payload?.data || [];
      setAddresses(
        addressList.map((address) => ({
          id: address._id,
          name: address.firstName + " " + address.lastName,
          address: address.address,
          companyName: address.companyName,
          additionalAddress: address.additionalAddress,
          city: address.city,
          country: address.country,
          postalCode: address.postalCode,
          isDefault: address.isDefault,
        })),
      );
      // Set selected default
      const def = addressList.find((a) => a.isDefault);
      if (def) setSelectedAddress(def._id);
      else if (addressList[0]) setSelectedAddress(addressList[0]._id);
    } catch (err) {
      handleError(err);
      setAddresses([]);
    } finally {
      setLoadingAddresses(false);
    }
  }, []);

  // Load cart once, then mark checked
  useEffect(() => {
    (async () => {
      try {
        await getCart();
      } finally {
        setCartChecked(true);
      }
    })();
  }, [getCart]);

  useEffect(() => {
    fetchDeliveryAddress();
  }, [fetchDeliveryAddress]);

  // Enforce flow: must come from Cart
  const cameFromCart =
    Boolean((location.state as any)?.fromCart) ||
    sessionStorage.getItem("flow.cartToAddress") === "1";

  useEffect(() => {
    if (!cartChecked) return;
    if (items.length === 0 || !cameFromCart) {
      navigate(`${RouteNames.Shop}/${RouteNames.Cart}`);
    } else {
      // consume the flag so refresh won't fail subsequently
      sessionStorage.removeItem("flow.cartToAddress");
    }
  }, [cartChecked, cameFromCart, items.length, navigate]);

  useLockScroll(isOpenAddAddressPopup || isProcessingPayment);

  const steps = ["Panier", "Adresse", "Paiement"];

  const handleProceedToPayment = () => {
    // Trigger Stripe payment via child component
    paymentRef.current?.submitPayment();
  };

  const handleRedirect = () => {
    navigate(RouteNames.Shop);
  };

  const handleSuccess = (transactionId?: string) => {
    sessionStorage.setItem("flow.addressToPayment", "1");
    const q = transactionId ? `?id=${transactionId}` : "";
    navigate(`${RouteNames.Shop}/${RouteNames.Payment}${q}`);
  };

  const handleStepClick = (step: number) => {
    if (step === 1) {
      navigate(`${RouteNames.Shop}/${RouteNames.Cart}`);
    } else if (step === 2) {
      return;
    } else if (step === 3) {
      navigate(`${RouteNames.Shop}/${RouteNames.Payment}`);
    }
  };

  const handleNavigateToCart = () => {
    navigate(`${RouteNames.Shop}/${RouteNames.Cart}`);
  };

  if (!cartChecked) {
    return (
      <div className="fixed inset-0 z-50 bg-black/40">
        <Loading className="h-full" />
      </div>
    );
  }

  return (
    <div>
      {isProcessingPayment && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <Loading className="h-full" />
        </div>
      )}
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-[12px]">
            <ButtonReturn onClick={handleRedirect} />
            <p className="text-lg font-semibold text-white">Shop</p>
          </div>
          <div
            className="flex cursor-pointer items-center gap-1 p-[6px]"
            onClick={handleNavigateToCart}
          >
            <AppIcon src="/assets/shop-icon.svg#id" width={18} height={18} />
            <p className="text-sm font-medium text-lavenderGray">Panier</p>
          </div>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[1100px] px-4 pb-[112px] lg:pb-12">
        <ProgressBar
          currentStep={2}
          steps={steps}
          onStepClick={handleStepClick}
        />

        <div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left Panel - Address & Payment */}
            <div className="mr-0 lg:col-span-2 lg:mr-[27px]">
              <BaseLabel
                title="Sélectionner l'adresse de livraison"
                className="text-base font-medium text-white"
              />
              {loadingAddresses ? (
                <div className="p-4 text-center text-lavenderGray flex-center">
                  <Spinner size={24} className="text-white" />
                </div>
              ) : (
                <div className="member-background card-border-5 mt-3 rounded-[18px]">
                  {addresses.length === 0 ? (
                    <div className="p-4 text-center text-lavenderGray">
                      Aucune adresse
                    </div>
                  ) : (
                    <RadioGroup
                      value={selectedAddress}
                      onValueChange={setSelectedAddress}
                      className="gap-0"
                    >
                      {addresses.map((address, index) => (
                        <AddressSelection
                          key={address.id}
                          address={address}
                          isLast={index === addresses.length - 1}
                        />
                      ))}
                    </RadioGroup>
                  )}
                </div>
              )}

              <div className="my-3 text-end" onClick={handleOpenPopup}>
                <button className="text-sm font-medium text-electricPurple">
                  Ajouter une nouvelle adresse
                </button>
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
                  fetchDeliveryAddress={fetchDeliveryAddress}
                />
              </>
              {/* Payment Method */}
              <PaymentMethod
                ref={paymentRef}
                selectedAddressId={selectedAddress}
                onSuccess={handleSuccess}
                onLoadingChange={setIsProcessingPayment}
              />
            </div>

            {/* Right Panel - Order Summary */}
            <div className="lg:col-span-1">
              <BaseLabel
                title="Votre commande"
                className="text-base text-white"
              />
              {items.length === 0 ? (
                <div className="mt-3 flex-center">
                  <p className="text-lavenderGray">Votre panier est vide</p>
                </div>
              ) : (
                <div className="member-background card-border-5 mt-3 rounded-[18px]">
                  {items.map((item, index) => (
                    <CartItem
                      key={item._id}
                      item={{
                        id: item._id,
                        productId: item.product._id,
                        productName: item.product.name,
                        glowave: item.glowave?.name ?? null,
                        name: item.title,
                        subtitle: item.subTitle,
                        quantity: item.quantity,
                        unitPrice: item.product.price,
                        totalPrice: item.product.price * item.quantity,
                      }}
                      onUpdateQuantity={updateQuantity}
                      onRemove={deleteCart}
                      isLast={index === items.length - 1}
                      className="px-3 py-[18px]"
                      classNameInfo="gap-[2px] flex-col items-start"
                      classFlex="flex-row lg:flex-col xl:flex-row"
                      classWidth="lg:w-full xl:w-[124px]"
                      classGap="gap-[10px]"
                    />
                  ))}
                </div>
              )}

              <OrderSummary
                items={items.map((item) => ({
                  id: item._id,
                  productId: item.product._id,
                  productName: item.product.name,
                  glowave: item.glowave?.name ?? null,
                  name: item.title,
                  subtitle: item.subTitle,
                  quantity: item.quantity,
                  unitPrice: item.product.price,
                  totalPrice: item.product.price * item.quantity,
                }))}
                className="mt-4"
              />

              <CommonButton
                variant="primary"
                className="w-full"
                onClick={handleProceedToPayment}
                disabled={!selectedAddress || isProcessingPayment}
              >
                <span className="text-base">Procéder au paiement</span>
              </CommonButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressPage;
