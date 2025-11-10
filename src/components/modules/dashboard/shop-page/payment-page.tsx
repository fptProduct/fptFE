import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import { Loading, Spinner } from "@/components/common/loading";
import TitleCommon from "@/components/common/title";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { TransactionActions } from "@/services/transaction/actions";
import type { TransactionDetail } from "@/services/transaction/types";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import OrderDetails from "./order-details";
import OrderItemsList from "./order-items-list";
import PaymentDeliveryInfo from "./payment-delivery-info";
import PaymentOrderSummary from "./payment-order-summary";

const PaymentPage = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleError = useHandleError();

  const [loading, setLoading] = useState(false);
  const [transaction, setTransaction] = useState<TransactionDetail | null>(
    null,
  );

  const transactionId = searchParams.get("id");

  useEffect(() => {
    const cameFromAddress =
      sessionStorage.getItem("flow.addressToPayment") === "1";
    if (!transactionId || !cameFromAddress) {
      navigate(`${RouteNames.Shop}/${RouteNames.Cart}`);
      return;
    }
  }, [transactionId, navigate]);

  useEffect(() => {
    if (!transactionId) return;
    (async () => {
      setLoading(true);
      try {
        const res =
          await TransactionActions.GetTransactionDetail(transactionId);
        setTransaction(res.payload);
        sessionStorage.removeItem("flow.addressToPayment");
      } catch (err) {
        handleError(err);
        navigate(`${RouteNames.Shop}/${RouteNames.Cart}`);
      } finally {
        setLoading(false);
      }
    })();
  }, [transactionId, navigate]);

  const orderData = transaction
    ? {
        orderId: transaction.orderId,
        orderDate: new Date(transaction.createdAt).toLocaleDateString("fr-FR"),
        deliveryTime: "environ 7 jours ouvrés",
        paymentMethod: transaction.paymentMethod,
        deliveryAddress: {
          company: transaction.receiveAddress.companyName,
          address: `${transaction.receiveAddress.address} ${transaction.receiveAddress.postalCode} ${transaction.receiveAddress.city}`,
        },
      }
    : null;

  const itemsFromTransaction = transaction
    ? transaction.pvcProducts.map((item) => ({
        id: item._id,
        productId: item.product._id,
        productName: item.product.name,
        glowave: item.glowave.name,
        name: item.title,
        subtitle: item.subTitle,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalPrice: item.unitPrice * item.quantity,
      }))
    : [];

  const handleRedirect = () => {
    navigate(RouteNames.Shop);
  };

  const handleTrackOrder = () => {
    if (transaction) console.log("Track order:", transaction.orderId);
  };

  const handleViewInvoice = () => {
    if (transaction)
      console.log("View invoice for order:", transaction.orderId);
  };

  return (
    <div className="pb-[63px] lg:pb-0">
      {loading && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <Loading className="h-full" />
        </div>
      )}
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
        {orderData && (
          <div className="mb-6">
            <OrderDetails
              orderId={orderData.orderId}
              orderDate={orderData.orderDate}
              deliveryTime={orderData.deliveryTime}
              onTrackOrder={handleTrackOrder}
              onViewInvoice={handleViewInvoice}
            />
          </div>
        )}

        {/* Order Items */}
        {!transaction ? (
          <div className="flex-center">
            <Spinner size={24} className="text-white" />
          </div>
        ) : itemsFromTransaction.length === 0 ? (
          <div className="flex-center">
            <p className="text-lavenderGray">Aucun article</p>
          </div>
        ) : (
          <div className="">
            <OrderItemsList items={itemsFromTransaction} />
          </div>
        )}

        {/* Payment and Delivery Info */}
        {orderData && (
          <div className="my-6">
            <PaymentDeliveryInfo
              paymentMethod={orderData.paymentMethod}
              deliveryAddress={orderData.deliveryAddress}
            />
          </div>
        )}

        {/* Order Summary */}
        <div>
          {transaction && (
            <PaymentOrderSummary
              originalAmount={transaction.originalAmount}
              amount={transaction.amount}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
