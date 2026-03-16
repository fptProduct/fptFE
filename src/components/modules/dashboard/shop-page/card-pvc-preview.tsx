import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import ExportCard, { ExportCardHandle } from "@/components/app/export-card";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import { Loading } from "@/components/common/loading";
import Overlay from "@/components/common/overlay";
import QuantityCounter from "@/components/common/quantity-counter";
import TitleCommon from "@/components/common/title";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import useHandleError from "@/hooks/use-handle-error";
import { RouteNames } from "@/services/app/route-names";
import { CartActions } from "@/services/cart/actions";
import type { CartRequest } from "@/services/cart/types";
import { ProductsActions } from "@/services/products/actions";
import type { products as ProductType } from "@/services/products/types";
import { UploadActions } from "@/services/upload-image/actions";
import { formatEuroIntl } from "@/utils/format-currency";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

// import { useCart } from "./cart-context";
import SelectorGloWave from "./selector-glowave";
import {
  CardPVCPreviewModelFormValues,
  cardPVCPreviewModelSchema,
} from "./validate-form-card-pvc-preview";

const FRONT_CARD_DEFAULT =
  "https://dashment-dev.s3.ap-southeast-1.amazonaws.com/2025/11/68f1d1ee26ee06b7b35b0e98-1762228421654ro3xz8.png";

const CardPVCPreview = () => {
  const [quantity, setQuantity] = useState(1);
  const [formValues, setFormValues] = useState({
    name: "",
    subtitle: "",
  });
  const [selectedGloWave, setSelectedGloWave] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as {
    selectedGlowaveId?: string;
    cardTitle?: string;
  } | null;
  const defaultGlowaveId = locationState?.selectedGlowaveId ?? null;
  const defaultCardTitle = locationState?.cardTitle ?? "";
  // const { cartItems } = useCart();
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const handleError = useHandleError();

  // Get productId from URL
  const searchParams = new URLSearchParams(location.search);
  const productId = searchParams.get("productId");

  const [currentProduct, setCurrentProduct] = useState<ProductType | null>(
    null,
  );

  const cardRef = useRef<ExportCardHandle>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!productId) {
        navigate(RouteNames.Shop);
        return;
      }
      try {
        const res = await ProductsActions.getProductsDetail(productId);
        setCurrentProduct(res.payload);
      } catch (err: any) {
        handleError(err);
        navigate(RouteNames.Shop);
      }
    };

    loadProduct();
  }, [productId, navigate]);

  useEffect(() => {
    if (defaultGlowaveId) {
      setSelectedGloWave(defaultGlowaveId);
    }
  }, [defaultGlowaveId]);

  const basePrice = currentProduct?.price || 0;
  const newPrice = basePrice * quantity;

  const handleRedirect = () => {
    navigate(RouteNames.Shop);
  };

  const { control, getValues, handleSubmit, setValue } =
    useForm<CardPVCPreviewModelFormValues>({
      resolver: zodResolver(cardPVCPreviewModelSchema),
      defaultValues: {
        name: "",
        subtitle: "",
      },
    });

  useEffect(() => {
    if (defaultCardTitle) {
      setFormValues((prev) => ({
        ...prev,
        name: defaultCardTitle,
      }));
      setValue("name", defaultCardTitle);
    }
  }, [defaultCardTitle, setValue]);

  const onSubmit = async () => {
    let cardImage = "";
    const formData = getValues();

    if (!currentProduct) return;

    if (!selectedGloWave) {
      toast.error("Veuillez choisir une GloWave Profile");
      return;
    }

    setIsLoading(true);

    try {
      const uri = await cardRef.current?.handleExport();
      if (uri) {
        try {
          const res = await UploadActions.UploadFile(uri);
          const uploadedUrl = res?.payload?.[0];
          if (uploadedUrl) {
            cardImage = uploadedUrl;
          }
        } catch (err: any) {
          handleError(err);
          setIsLoading(false);
          return;
        }
      }

      const payload: CartRequest = {
        glowave: selectedGloWave || "",
        product: currentProduct._id,
        title: formData.name,
        subTitle: formData.subtitle,
        quantity: quantity,
        frontCard: FRONT_CARD_DEFAULT,
        backCard: cardImage,
      };

      await CartActions.AddCart(payload);
      toast.success("Ajouté au panier avec succès");
      setIsLoading(false);
      navigate(`${RouteNames.Shop}/${RouteNames.Cart}`);
    } catch (err: any) {
      handleError(err);
      setIsLoading(false);
    }
  };

  return (
    <div>
      {isLoading && (
        <Overlay isOpen={isLoading} onClose={() => {}}>
          <Loading />
        </Overlay>
      )}
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-[12px]">
            <ButtonReturn onClick={handleRedirect} />
            <p className="text-lg font-semibold text-white">Shop</p>
          </div>
          <div
            className="flex cursor-pointer items-center gap-1 p-[6px] hover:text-white"
            onClick={() => navigate(`${RouteNames.Shop}/${RouteNames.Cart}`)}
          >
            <AppIcon src="/assets/shop-icon.svg#id" width={18} height={18} />
            <p className="text-sm font-medium text-lavenderGray">Panier</p>
          </div>
        </div>
      </NavBar>

      <div className="flex flex-col lg:min-h-screen lg:flex-row">
        {/* right preview */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[600px] px-4 py-4 lg:pb-[24px] lg:pt-[60px]">
            <TitleCommon
              className="mb-6 text-start text-[34px] font-bold leading-[34px]"
              title={currentProduct?.name || ""}
            />

            {/* Selector GloWave */}
            <SelectorGloWave
              onSelectionChange={({ id, name }) => {
                setSelectedGloWave(id);
                if (name) {
                  setFormValues((prev) => ({
                    ...prev,
                    name,
                  }));
                  setValue("name", name);
                }
              }}
              defaultGlowaveId={defaultGlowaveId}
            />

            <form className="mt-3">
              <div className="relative flex flex-col space-y-[1px]">
                <BaseLabel title="Nom de la carte" />
                <Controller
                  name="name"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <BaseInput
                        {...field}
                        placeholder="Prénom Nom"
                        error={error?.message}
                        maxLength={25}
                        onChange={(e) => {
                          field.onChange(e);
                          setFormValues((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }));
                        }}
                      />
                      <span className="absolute top-[65px] self-end text-[10px] font-medium opacity-40 md:top-[63px]">
                        {field.value?.length || 0}/25
                      </span>
                    </>
                  )}
                />
              </div>

              <div className="relative mt-[15px] flex flex-col space-y-[1px]">
                <BaseLabel title="Sous-titre (falcultatif)" />
                <Controller
                  name="subtitle"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <>
                      <BaseInput
                        {...field}
                        placeholder="Entreprise"
                        error={error?.message}
                        maxLength={25}
                        onChange={(e) => {
                          field.onChange(e);
                          setFormValues((prev) => ({
                            ...prev,
                            subtitle: e.target.value,
                          }));
                        }}
                      />
                      <span className="absolute top-[65px] self-end text-[10px] font-medium opacity-40 md:top-[63px]">
                        {field.value?.length || 0}/25
                      </span>
                    </>
                  )}
                />
              </div>
            </form>
            {/* Quantity */}
            <div className="mt-[15px] space-y-[1px]">
              <BaseLabel title="Nombre de carte" />
              <div className="flex items-center justify-between">
                <QuantityCounter value={quantity} onChange={setQuantity} />
                <div className="flex items-end gap-1">
                  <p className="text-[22px] font-semibold leading-[30.2px]">
                    {formatEuroIntl(newPrice)}€
                  </p>
                  <p className="text-xs font-semibold leading-[22px]">HT</p>
                </div>
              </div>
            </div>
            {/* Button */}
            <CommonButton
              variant="primary"
              className="mt-6"
              onClick={handleSubmit(onSubmit)}
            >
              <span className="text-base">Commander</span>
            </CommonButton>
          </div>
        </div>
        {/* left preview */}
        <div className="background-iphone overflow-x-auto md:min-h-0">
          <div className="sticky top-0 p-[15px]">
            <p className="mb-[15px] text-xs font-medium text-lavenderGray lg:mb-[29px]">
              Preview
            </p>
            <div className="lg:mb-o mb-[85px] w-full text-center lg:w-[400px] xl:w-[430px]">
              <div className="flex flex-col items-center justify-start gap-4 overflow-x-auto scrollbar-hide sm:flex-row md:justify-center lg:flex-col">
                <div className="cart-glowave-gradient relative h-[230px] w-[350px] flex-shrink-0 rounded-xl flex-center">
                  <AppIcon
                    src="/assets/logo-glowave.svg"
                    width={133}
                    height={33}
                  />
                  <AppIcon
                    src="/assets/wave-icon.svg"
                    width={18}
                    height={18}
                    className="absolute right-5 top-5"
                  />
                </div>

                {/* <div className="cart-glowave-gradient relative h-[230px] w-[350px] flex-shrink-0 rounded-xl flex-center">
                  <AppIcon
                    src="/assets/logo-color.svg"
                    width={133}
                    height={33}
                  />

                  <div className="absolute left-5 top-4 flex flex-col items-start gap-1">
                    <p className="text-[15.32px] font-normal text-white">
                      {formValues.name || "Prénom Nom"}
                    </p>
                    <p className="text-[10.66px] font-bold text-lightPurple">
                      {formValues.subtitle || "Entreprise"}
                    </p>
                  </div>

                  <AppIcon
                    src="/assets/qr-icon.svg"
                    width={64}
                    height={64}
                    className="absolute bottom-5 right-5"
                  />
                </div> */}
                <ExportCard
                  ref={cardRef}
                  text1={formValues.name}
                  text2={formValues.subtitle}
                  glowaveId={selectedGloWave || ""}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPVCPreview;
