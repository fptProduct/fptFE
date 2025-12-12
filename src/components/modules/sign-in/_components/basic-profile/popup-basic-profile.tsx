import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

import { AppActions } from "@/services/app/actions";
import {
  companyNameValidate,
  firstNameValidate,
  lastNameValidate,
} from "@/services/app/validate";
import { optionalEmpty } from "@/utils/optional-empty-validation";

const basicProfileSchema = z.object({
  firstName: firstNameValidate,
  lastName: lastNameValidate,
  companyName: optionalEmpty(companyNameValidate),
  referralParent: optionalEmpty(z.string().trim()),
});

export type BasicProfileFormValues = z.infer<typeof basicProfileSchema>;

interface PopupBasicProfileProps {
  onComplete: () => void;
  setBasicProfile: (value: BasicProfileFormValues) => void;
}

const PopupBasicProfile = ({
  onComplete,
  setBasicProfile,
}: PopupBasicProfileProps) => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
  } = useForm<BasicProfileFormValues>({
    resolver: zodResolver(basicProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
      referralParent: AppActions.getLSReferralCode() || "",
    },
  });

  const onSubmit = async (data: BasicProfileFormValues) => {
    setBasicProfile({
      firstName: data.firstName,
      lastName: data.lastName,
      companyName: data.companyName,
      referralParent: data.referralParent,
    });
    onComplete();
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center px-4 md:w-[400px] md:px-0">
      <div className="mb-4 text-center">
        <TitleCommon
          title="Bienvenue sur GloWave"
          className="mb-[10px] px-0 text-5xl sm:px-[56px]"
          width={400}
        />
        <p className="text-sm font-medium text-lavenderGray">
          Parlez-nous un peu de vous.
        </p>
      </div>

      {/* Form */}
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        {/* First Name */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Prénom" />
          <div className="relative">
            <Controller
              name="firstName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder="Entrez votre prénom"
                    error={error?.message}
                  />
                </>
              )}
            />
          </div>
        </div>

        {/* Last Name */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Nom" />
          <div className="relative">
            <Controller
              name="lastName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder="Entrez votre nom"
                    error={error?.message}
                  />
                </>
              )}
            />
          </div>
        </div>

        {/* Company */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Entreprise (facultatif)" />
          <div className="relative">
            <Controller
              name="companyName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder="Entrez le nom de votre entreprise"
                    error={error?.message}
                  />
                </>
              )}
            />
          </div>
        </div>

        <div className="mt-3 space-y-2">
          <BaseLabel title="Référent" />
          <div className="relative">
            <Controller
              name="referralParent"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder="Entrez le nom de votre référent"
                    error={error?.message}
                    disabled={AppActions.getLSReferralCode() !== null}
                    isShowClear={AppActions.getLSReferralCode() == null}
                  />
                </>
              )}
            />
          </div>
        </div>
        <CommonButton
          className="mt-8 h-[38px] w-full"
          type="submit"
          isLoading={isLoading}
        >
          <span className="text-base">Continuer</span>
        </CommonButton>
      </form>
    </div>
  );
};

export default PopupBasicProfile;
