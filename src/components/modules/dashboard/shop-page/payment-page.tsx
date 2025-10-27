import { useState } from "react";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

import { RouteNames } from "@/services/app/route-names";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import { useCart } from "./cart-context";
import OrderDetails from "./order-details";
import OrderItemsList from "./order-items-list";
import PaymentDeliveryInfo from "./payment-delivery-info";
import PaymentOrderSummary from "./payment-order-summary";

const PaymentPage = () => {
  const { cartItems, clearCart } = useCart();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navigate = useNavigate();

  const orderData = {
    orderId: "2000025469849",
    orderDate: "01/11/2025",
    deliveryTime: "environ 7 jours ouvrés",
    paymentMethod: "Visa ending in 0000",
    deliveryAddress: {
      company: "ANFCI",
      address: "470 Chemin de Lunel 34400 Villetelle",
    },
  };

  const handleRedirect = () => {
    navigate(RouteNames.Shop);
  };

  const handleContinueShopping = () => {
    clearCart();
    navigate(RouteNames.Shop);
  };

  const handleTrackOrder = () => {
    console.log("Track order:", orderData.orderId);
  };

  const handleViewInvoice = () => {
    console.log("View invoice for order:", orderData.orderId);
  };

  return (
    <div className="pb-[63px] lg:pb-0">
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <ButtonReturn onClick={handleContinueShopping} />
          <p className="text-lg font-semibold text-white">Shop</p>
          <div className="flex items-center gap-1 p-[6px]">
            <AppIcon src="/assets/shop-icon.svg#id" width={18} height={18} />
            <p className="text-sm font-medium text-lavenderGray">Panier</p>
          </div>
        </div>
      </NavBar>

      <div className="mx-auto max-w-[860px] px-4 pb-12 pt-4 lg:pt-[60px] xl:px-0">
        {/* Header */}
        <div className="flex flex-col items-center space-y-3 pb-[30px]">
          {/* Checkmark Icon */}
          <AppIcon
            src="/assets/check-badge-icon.svg"
            width={44}
            height={44}
            className="text-white"
          />

          {/* Thank you message */}
          <TitleCommon
            title="Merci pour votre commande !"
            className="text-[34px] font-bold leading-none"
          />

          <CommonButton
            onClick={handleRedirect}
            variant="secondary"
            classNameContent="card-social"
          >
            Continuer mes achats
          </CommonButton>
        </div>

        {/* Order Details */}
        <div className="mb-6">
          <OrderDetails
            orderId={orderData.orderId}
            orderDate={orderData.orderDate}
            deliveryTime={orderData.deliveryTime}
            onTrackOrder={handleTrackOrder}
            onViewInvoice={handleViewInvoice}
          />
        </div>

        {/* Order Items */}
        {cartItems.length === 0 ? (
          <div className="flex-center">
            <p className="text-lavenderGray">Votre panier est vide</p>
          </div>
        ) : (
          <div className="">
            <OrderItemsList items={cartItems} />
          </div>
        )}

        {/* Payment and Delivery Info */}
        <div className="my-6">
          <PaymentDeliveryInfo
            paymentMethod={orderData.paymentMethod}
            deliveryAddress={orderData.deliveryAddress}
          />
        </div>

        {/* Order Summary */}
        <div>
          <PaymentOrderSummary items={cartItems} />
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
