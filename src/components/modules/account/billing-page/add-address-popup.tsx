import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useHandleError from "@/hooks/use-handle-error";
import useHandleFormError from "@/hooks/use-handle-form-error";
import { cn } from "@/lib/utils";
import { UserActions } from "@/services/user/actions";
import {
  CreateDeliveryAddressRequest,
  UpdateDeliveryAddressRequest,
} from "@/services/user/types";

// import { UserActions } from "@/services/user/actions";
import {
  DeliveryAddressFormValues,
  deliveryAddressSchema,
} from "./validate-delivery-address";

interface AddAddressPopupProps {
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
  id?: string;
  fetchDeliveryAddress?: () => Promise<void>;
}
const AddAddressPopup = ({
  isOpen,
  onClose,
  className,
  id,
  fetchDeliveryAddress,
}: AddAddressPopupProps) => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    reset,
    ...form
  } = useForm<DeliveryAddressFormValues>({
    resolver: zodResolver(deliveryAddressSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      address: "",
      additionalAddress: "",
      country: "",
      city: "",
      postalCode: "",
      email: "",
      phone: "",
    },
  });

  const handleFormError = useHandleFormError();
  const handleError = useHandleError();

  useEffect(() => {
    const fetchAddressDetail = async () => {
      try {
        const res = await UserActions.GetDeliveryAddressDetail(id as string);
        reset({
          firstName: res.payload.firstName,
          lastName: res.payload.lastName,
          companyName: res.payload.companyName,
          address: res.payload.address,
          additionalAddress: res.payload.additionalAddress,
          country: res.payload.country,
          city: res.payload.city,
          postalCode: res.payload.postalCode,
          email: res.payload.email,
          phone: res.payload.phone,
        });
      } catch (error) {
        handleError(error);
      }
    };

    if (id) {
      fetchAddressDetail();
    } else {
      reset({
        firstName: "",
        lastName: "",
        companyName: "",
        address: "",
        additionalAddress: "",
        country: "",
        city: "",
        postalCode: "",
        email: "",
        phone: "",
      });
    }
  }, [isOpen, reset, id]);

  const onSubmit = async (data: DeliveryAddressFormValues) => {
    const dataRequest: CreateDeliveryAddressRequest = {
      firstName: data.firstName,
      lastName: data.lastName,
      companyName: data.companyName,
      address: data.address,
      additionalAddress: data.additionalAddress,
      country: data.country,
      city: data.city,
      postalCode: data.postalCode,
      email: data.email,
      phone: data.phone,
    };

    const dataUpdateRequest: UpdateDeliveryAddressRequest = {
      firstName: data.firstName,
      lastName: data.lastName,
      companyName: data.companyName ? data.companyName : null,
      address: data.address,
      additionalAddress: data.additionalAddress ? data.additionalAddress : null,
      country: data.country,
      city: data.city,
      postalCode: data.postalCode,
      email: data.email,
      phone: data.phone,
    };

    if (id) {
      try {
        await UserActions.UpdateDeliveryAddress(id, dataUpdateRequest);
        toast.success("Adresse de livraison mis à jour");
        fetchDeliveryAddress?.();
        onClose?.();
      } catch (error: any) {
        handleFormError(form as any, error);
      }
      return;
    }

    try {
      await UserActions.CreateDeliveryAddress(dataRequest);
      toast.success("Adresse de livraison ajoutée");
      fetchDeliveryAddress?.();
      onClose?.();
    } catch (error: any) {
      handleFormError(form as any, error);
    }
  };

  const handleCancel = () => {
    onClose?.();
  };

  return (
    <div
      className={cn(
        "background-calendar input-border filter-blur w-[356px] rounded-xl py-5 transition-all duration-300 ease-in-out sm:w-[440px]",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
    >
      <h4 className="px-5 text-base font-medium">
        Ajouter une adresse de livraison
      </h4>
      <form
        className="mt-[25px] max-h-[380px] overflow-y-auto pl-5 lg:max-h-[520px]"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="pr-5">
          <div className="space-y-1">
            <BaseLabel title="Prénom" />
            <Controller
              name="firstName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre prénom"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Nom" />
            <Controller
              name="lastName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre nom"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Entreprise" />
            <Controller
              name="companyName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez le nom de votre entreprise"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Adresse" />
            <Controller
              name="address"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre adresse"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Complément d’adresse (facultatif)" />
            <Controller
              name="additionalAddress"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre complément d’adresse"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Code postal" />
            <Controller
              name="postalCode"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre code postal"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Ville" />
            <Controller
              name="city"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre ville"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Pays" />
            <Controller
              name="country"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre pays"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Email" />
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre email"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-3 space-y-1">
            <BaseLabel title="Téléphone" />
            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre numéro de téléphone"
                    error={error?.message}
                    className="h-[35px]"
                  />
                </>
              )}
            />
          </div>

          <div className="mt-[25px] flex flex-col gap-2 sm:flex-row">
            <CommonButton
              variant="secondary"
              type="button"
              className="order-2 h-[38px] flex-1 sm:order-1"
              onClick={handleCancel}
            >
              <span className="text-base">Annuler</span>
            </CommonButton>
            <CommonButton
              variant="primary"
              className="order-1 h-[38px] flex-1 sm:order-2"
              isLoading={isLoading}
            >
              <span className="text-base">Mettre à jour</span>
            </CommonButton>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AddAddressPopup;
