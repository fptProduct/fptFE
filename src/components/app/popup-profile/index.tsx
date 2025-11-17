import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";
import { BasicProfileFormValues } from "@/components/modules/sign-in/_components/basic-profile/popup-basic-profile";

import useHandleFormError from "@/hooks/use-handle-form-error";
import { AppActions } from "@/services/app/actions";
import {
  additionalAddressValidate,
  addressValidate,
  cityValidate,
  countryValidate,
  postalCodeValidate,
} from "@/services/app/validate";
import { useMembershipStore } from "@/services/membership/stores";
import { UserActions } from "@/services/user/actions";
import { IUserUpdate } from "@/services/user/types";
import { optionalEmpty } from "@/utils/optional-empty-validation";

interface PopupProfileProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  basicProfile: BasicProfileFormValues;
}

export const profileSchema = z.object({
  address: optionalEmpty(addressValidate),
  additionalAddress: optionalEmpty(additionalAddressValidate),
  country: optionalEmpty(countryValidate),
  city: optionalEmpty(cityValidate),
  postalCode: optionalEmpty(postalCodeValidate),
});

export type Profile = z.infer<typeof profileSchema>;

const PopupProfile = ({
  isOpen,
  onClose,
  onComplete,
  basicProfile,
}: PopupProfileProps) => {
  const handleError = useHandleFormError();
  const { fetchMembership } = useMembershipStore();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    ...form
  } = useForm<Profile>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      address: "",
      additionalAddress: "",
      country: "",
      city: "",
      postalCode: "",
    },
  });

  const onSubmit = async (data: Profile) => {
    const dataRequest: IUserUpdate = {
      ...basicProfile,
      address: data.address,
      additionalAddress: data.additionalAddress,
      country: data.country,
      city: data.city,
      postalCode: data.postalCode,
    };

    try {
      await UserActions.UpdateMe(dataRequest);
      toast.success("Profil mis à jour avec succès");
      AppActions.removeLSReferralCode();

      const [userRes] = await Promise.all([
        UserActions.GetMe(),
        fetchMembership(),
      ]);
      UserActions.setState({ user: userRes.payload });

      onClose();
      onComplete();
    } catch (error: any) {
      handleError(form as any, error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="relative flex w-full max-w-md flex-col items-center px-4 pt-20 sm:pt-0 md:w-[400px] md:px-0">
      {/* Close Button */}

      <div className="mb-5 text-center">
        <TitleCommon
          title="Bienvenue sur GloWave"
          className="mb-2 text-5xl"
          width={300}
        />
        <p className="text-sm text-lavenderGray">Parlez-nous un peu de vous.</p>
      </div>

      {/* Form */}
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        {/* Address */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Adresse" />
          <Controller
            name="address"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre adresse"
                error={error?.message}
              />
            )}
          />
        </div>

        {/* Additional Address */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Complément d'adresse (facultatif)" />
          <Controller
            name="additionalAddress"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre complément d'adresse"
                error={error?.message}
              />
            )}
          />
        </div>

        {/* Postal Code */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Code postal" />
          <Controller
            name="postalCode"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre code postal"
                error={error?.message}
              />
            )}
          />
        </div>

        {/* City */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Ville" />
          <Controller
            name="city"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre ville"
                error={error?.message}
              />
            )}
          />
        </div>

        {/* Country */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Pays" />
          <Controller
            name="country"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Entrez votre pays"
                error={error?.message}
              />
            )}
          />
        </div>

        <ButtonPrimary
          title="Continuer"
          className="mb-4 mt-8 w-full px-5 py-2 md:mb-0"
          type="submit"
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default PopupProfile;
