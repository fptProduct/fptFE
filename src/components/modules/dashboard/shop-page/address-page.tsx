import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import Overlay from "@/components/common/overlay";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import { RadioGroup } from "@/components/ui/radio-group";

import useLockScroll from "@/hooks/use-lock-scroll";
import { RouteNames } from "@/services/app/route-names";

import AddAddressPopup from "../../account/billing-page/add-address-popup";
import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import AddressSelection from "./address-selection";
import CartItem from "./cart-item";
import OrderSummary from "./order-summary";
import PaymentMethod from "./payment-method";
import ProgressBar from "./progress-bar";
import { useCartData } from "./use-cart-data";
import { useDeleteCart } from "./use-delete-cart";
import { useUpdateCartQuantity } from "./use-update-cart-quantity";

interface Address {
  id: string;
  name: string;
  address: string;
  isDefault?: boolean;
}

const AddressPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const navigate = useNavigate();

  const { items, setItems, getCart } = useCartData();
  const { updateQuantity } = useUpdateCartQuantity(setItems);
  const { deleteCart } = useDeleteCart(setItems);

  const [selectedAddress, setSelectedAddress] = useState<string>("1");
  const [isOpenAddAddressPopup, setIsOpenAddAddressPopup] = useState(false);

  const handleOpenPopup = () => {
    setIsOpenAddAddressPopup(true);
  };

  useEffect(() => {
    getCart();
  }, [getCart]);

  useLockScroll(isOpenAddAddressPopup);

  const addresses: Address[] = [
    {
      id: "1",
      name: "ANFCI",
      address: "470 Chemin de Lunel, 34400 Lunel, FRANCE",
      isDefault: true,
    },
    {
      id: "2",
      name: "Stéphane Miralles",
      address: "10 Chemin de Montpellier, 34000 Montpellier, FRANCE",
    },
  ];

  const steps = ["Panier", "Adresse", "Paiement"];

  const handleProceedToPayment = () => {
    navigate(`${RouteNames.Shop}/${RouteNames.Payment}`);
  };

  const handleRedirect = () => {
    navigate(RouteNames.Shop);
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

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <ButtonReturn onClick={handleRedirect} />
          <p className="text-lg font-semibold text-white">Shop</p>
          <div className="flex items-center gap-1 p-[6px]">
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
            <div className="lg:col-span-2">
              <BaseLabel
                title="Sélectionner l'adresse de livraison"
                className="text-base font-medium text-white"
              />

              <div className="member-background card-border-5 mt-3 rounded-[18px]">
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
              </div>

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
                />
              </>

              {/* Payment Method */}
              <PaymentMethod />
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
                      classNameInfo="gap-[2px]"
                      classFlex="flex-row lg:flex-col xl:flex-row"
                      classWidth="lg:w-full xl:w-[124px]"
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
              />

              <CommonButton
                variant="primary"
                className="w-full"
                onClick={handleProceedToPayment}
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
