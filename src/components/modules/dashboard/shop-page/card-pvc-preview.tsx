import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import QuantityCounter from "@/components/common/quantity-counter";
import TitleCommon from "@/components/common/title";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import SelectorGloWave from "./selector-glowave";
import {
  CardPVCPreviewModelFormValues,
  cardPVCPreviewModelSchema,
} from "./validate-form-card-pvc-preview";

const CardPVCPreview = () => {
  const [quantity, setQuantity] = useState(1);
  const [formValues, setFormValues] = useState({
    name: "",
    subtitle: "",
  });
  const [selectedGloWave, setSelectedGloWave] = useState<string | null>(null);

  type LocationState = { price: string };

  const navigate = useNavigate();
  const location = useLocation();
  const { price } = location.state as LocationState;
  const handleRedirect = () => {
    navigate(RouteNames.Shop);
  };
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const { control, getValues } = useForm<CardPVCPreviewModelFormValues>({
    resolver: zodResolver(cardPVCPreviewModelSchema),
    defaultValues: {
      name: "",
      subtitle: "",
    },
  });

  const handleSubmit = () => {
    const formData = getValues();
    const orderData = {
      glowave: selectedGloWave,
      name: formData.name,
      subtitle: formData.subtitle,
      quantity: quantity,
      price: price,
    };

    console.log("Commander Data:", orderData);
  };
  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <ButtonReturn onClick={handleRedirect} />
          <p className="text-lg font-semibold text-white">Shop</p>
          <div className="flex cursor-pointer items-center gap-1 p-[6px]">
            <AppIcon src="/assets/shop-icon.svg#id" width={18} height={18} />
            <p className="text-sm font-medium text-lavenderGray">Panier</p>
          </div>
        </div>
      </NavBar>

      <div className="flex flex-col lg:min-h-screen lg:flex-row">
        {/* right preview */}
        <div className="flex-1 overflow-y-auto">
          <div className="px-20 pb-[24px] pt-[60px]">
            <TitleCommon
              className="mb-6 text-start text-[34px] font-bold leading-[34px]"
              title="Carte PVC"
            />

            {/* Selector GloWave */}
            <SelectorGloWave onSelectionChange={setSelectedGloWave} />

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
                    {price}€
                  </p>
                  <p className="text-xs font-semibold leading-[20px]">HT</p>
                </div>
              </div>
            </div>
            {/* Button */}
            <CommonButton
              variant="primary"
              className="mt-6"
              onClick={handleSubmit}
            >
              <span className="text-base">Commander</span>
            </CommonButton>
          </div>
        </div>
        {/* left preview */}
        <div className="background-iphone min-h-scree hidden md:block md:min-h-0">
          <div className="sticky top-0 min-h-screen p-[15px]">
            <p className="text-xs font-medium text-lavenderGray">Preview</p>
            <div className="flex h-full items-center justify-center pb-20">
              <div className="flex w-[300px] justify-center py-5 xl:w-[430px]">
                <div className="flex flex-col items-center gap-4">
                  <div className="cart-glowave-gradient relative h-[230px] w-[350px] rounded-xl flex-center">
                    <AppIcon
                      src="/assets/logo-glowave.svg"
                      width={133}
                      height={33}
                    />
                    <AppIcon
                      src="/assets/wave-icon.svg"
                      width={15}
                      height={12}
                      className="absolute right-5 top-5"
                    />
                  </div>

                  <div className="cart-glowave-gradient relative h-[230px] w-[350px] rounded-xl flex-center">
                    <AppIcon
                      src="/assets/logo-color.svg"
                      width={133}
                      height={33}
                    />

                    <div className="absolute left-5 top-4 flex flex-col gap-1">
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPVCPreview;
