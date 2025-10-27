import { useState } from "react";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import { useCart } from "./cart-context";
import CartItem from "./cart-item";
import OrderSummary from "./order-summary";
import ProgressBar from "./progress-bar";

const CartPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const [coupon, setCoupon] = useState<string>("");
  const [showCouponInput, setShowCouponInput] = useState<boolean>(true);

  const handlePlaceOrder = () => {
    navigate(`${RouteNames.Shop}/${RouteNames.Address}`);
  };

  const handleRedirect = () => {
    navigate(RouteNames.Shop);
  };

  const handleStepClick = (step: number) => {
    if (step === 1) {
      return;
    } else if (step === 2) {
      navigate(`${RouteNames.Shop}/${RouteNames.Address}`);
    } else if (step === 3) {
      navigate(`${RouteNames.Shop}/${RouteNames.Payment}`);
    }
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <ButtonReturn onClick={handleRedirect} />
          <p className="text-lg font-semibold text-white">Panier</p>
          <div className="flex items-center gap-1 p-[6px]">
            <AppIcon src="/assets/shop-icon.svg#id" width={18} height={18} />
            <p className="text-sm font-medium text-lavenderGray">Panier</p>
          </div>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[1100px] px-4 pb-[112px] lg:pb-12">
        {/* Progress Bar */}
        <ProgressBar
          currentStep={1}
          steps={["Panier", "Adresse", "Paiement"]}
          onStepClick={handleStepClick}
        />

        <div className="">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left Panel - Cart Items */}
            <div className="lg:col-span-2">
              {cartItems.length === 0 ? (
                <div className="flex-center">
                  <p className="text-lavenderGray">Votre panier est vide</p>
                </div>
              ) : (
                <div className="member-background card-border-5 rounded-[18px]">
                  {cartItems.map((item, index) => (
                    <CartItem
                      key={item.id}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeFromCart}
                      isLast={index === cartItems.length - 1}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              {/* Right Panel - Order Summary */}
              <BaseLabel
                title="Coupons"
                className="text-base font-medium text-white"
              />
              {showCouponInput ? (
                <BaseInput
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupons"
                  isShowClear={false}
                  className="mt-1"
                  icon={
                    <AppIcon
                      src="/assets/tick-icon.svg#id"
                      width={18}
                      height={18}
                      className="cursor-pointer"
                      onClick={() => {
                        if (coupon?.trim()) {
                          setShowCouponInput(false);
                        }
                      }}
                    />
                  }
                  leftIcon={
                    <AppIcon
                      src="/assets/coupon-icon.svg#id"
                      width={18}
                      height={18}
                    />
                  }
                />
              ) : (
                <div className="input-gradient input-border rounded-[14px] border px-[10px] py-[10px]">
                  <div className="flex flex-wrap justify-between">
                    <div className="flex items-center gap-[11px]">
                      <AppIcon
                        src="/assets/coupon-icon.svg#id"
                        width={18}
                        height={18}
                      />
                      <p className="text-sm font-medium text-outerSpace">
                        Coupons
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <p className="text-sm font-medium uppercase text-emerald">
                        {coupon}
                      </p>
                      <AppIcon
                        src="/assets/close-2.svg#id"
                        width={18}
                        height={18}
                        className="cursor-pointer"
                        onClick={() => {
                          setCoupon("");
                          setShowCouponInput(true);
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <OrderSummary items={cartItems} />
              <CommonButton
                variant="primary"
                className="w-full"
                onClick={handlePlaceOrder}
              >
                <span className="text-base">Passer commande</span>
              </CommonButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
