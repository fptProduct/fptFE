import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

import useHandleError from "@/hooks/use-handle-error";
import {
  additionalAddressValidate,
  addressValidate,
  cityValidate,
  companyNameValidate,
  countryValidate,
  emailValidate,
  firstNameValidate,
  lastNameValidate,
  postalCodeValidate,
} from "@/services/app/validate";
import { SalesActions } from "@/services/sales/actions";
import { CreateSaleAccountRequest } from "@/services/sales/types";
import { optionalEmpty } from "@/utils/optional-empty-validation";

import ButtonNavigate from "../_components/button-navigate";

type TabType = "profile" | "billing";

const tabs = [
  {
    id: "profile" as TabType,
    label: "Profil",
    icon: "/assets/user-icon.svg#id",
  },
  {
    id: "billing" as TabType,
    label: "Facturation",
    icon: "/assets/wallet-icon.svg#id",
  },
];

const accountSchema = z.object({
  email: emailValidate,
  firstName: firstNameValidate,
  lastName: lastNameValidate,
  companyName: optionalEmpty(companyNameValidate),
  address: optionalEmpty(addressValidate),
  additionalAddress: optionalEmpty(additionalAddressValidate),
  country: optionalEmpty(countryValidate),
  city: optionalEmpty(cityValidate),
  postalCode: optionalEmpty(postalCodeValidate),
});

export type accountFormValues = z.infer<typeof accountSchema>;

interface ResellerAccountProps {
  setIsChoosingCreationMode: React.Dispatch<React.SetStateAction<boolean>>;
  onSuccess?: () => void;
  setImpersonationToken: React.Dispatch<React.SetStateAction<string>>;
}
const ResellerAccount = ({
  setIsChoosingCreationMode,
  onSuccess,
  setImpersonationToken,
}: ResellerAccountProps) => {
  const handleError = useHandleError();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
  } = useForm<accountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      companyName: "",
      address: "",
      additionalAddress: "",
      country: "",
      city: "",
      postalCode: "",
    },
  });

  const [activeTab, setActiveTab] = useState<TabType>("profile");

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const onSubmit = async (data: accountFormValues) => {
    const dataRequest: CreateSaleAccountRequest = {
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      companyName: data.companyName,
      address: data.address,
      additionalAddress: data.additionalAddress,
      country: data.country,
      city: data.city,
      postalCode: data.postalCode,
    };

    try {
      const res = await SalesActions.CreateSaleAccount(dataRequest);
      setIsChoosingCreationMode(true);
      setImpersonationToken(res.payload.impersonationToken);
      onSuccess?.();
    } catch (error: any) {
      handleError(error);
    }
  };

  return (
    <div className="h-max max-h-full w-[460px] py-[30px]">
      <TitleCommon
        title="Compte Revendeur"
        className="mx-auto w-[251px] text-center text-[48px] leading-[52px]"
      />
      <p className="mt-[10px] text-center text-sm font-medium text-lavenderGray">
        Renseignez les informations du revendeurs
      </p>

      <div className="input-border mt-[30px] w-full rounded-[18px] border bg-[#FFFFFF0D] p-[30px]">
        <div
          className="rounded-full"
          style={{ boxShadow: "0px 0px 150px 0px #7700FF" }}
        >
          <div
            className="flex h-[43px] items-center gap-1 rounded-full border border-lightGray p-1"
            style={{ boxShadow: "0px 0px 24px 0px #6600FF4D inset" }}
          >
            {tabs.map((tab) => (
              <ButtonNavigate
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                isActive={activeTab === tab.id}
                icon={tab.icon}
                className="flex-1 border text-sm text-lavenderGray"
                classNameContent="sm:gap-1"
              >
                {tab.label}
              </ButtonNavigate>
            ))}
          </div>
        </div>

        {/* form */}
        <form className="mt-3 w-full">
          {activeTab === "profile" ? (
            <div key={activeTab}>
              {/* Email */}
              <div className="space-y-1">
                <BaseLabel title="Adresse email" />
                <div className="relative">
                  <Controller
                    name="email"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <BaseInput
                          {...field}
                          type="text"
                          placeholder="Saisir l’adresse email"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>
              {/* First Name */}
              <div className="mt-3 space-y-1">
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
                          placeholder="Saisir le prénom"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>
              {/* Last Name */}
              <div className="mt-3 space-y-1">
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
                          placeholder="Saisir le nom"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>
              {/* Company */}
              <div className="mt-3 space-y-1">
                <BaseLabel title="Entreprise (Facultatif)" />
                <div className="relative">
                  <Controller
                    name="companyName"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <BaseInput
                          {...field}
                          type="text"
                          placeholder="Saisir le nom de l'entreprise"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div key={activeTab}>
              {/* Address */}
              <div className="space-y-1">
                <BaseLabel title="Adresse" />
                <div className="relative">
                  <Controller
                    name="address"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <BaseInput
                          {...field}
                          type="text"
                          placeholder="Entrez votre adresse"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>

              {/* Additional address */}
              <div className="mt-3 space-y-1">
                <BaseLabel title="Complément d'adresse (facultatif)" />
                <div className="relative">
                  <Controller
                    name="additionalAddress"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <BaseInput
                          {...field}
                          type="text"
                          placeholder="Entrez votre complément d’adresse"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>

              {/* Code postal */}
              <div className="mt-3 space-y-1">
                <BaseLabel title="Code postal" />
                <div className="relative">
                  <Controller
                    name="postalCode"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <BaseInput
                          {...field}
                          type="text"
                          placeholder="Entrez votre code postal"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>

              {/* City */}
              <div className="mt-3 space-y-1">
                <BaseLabel title="Ville" />
                <div className="relative">
                  <Controller
                    name="city"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <BaseInput
                          {...field}
                          type="text"
                          placeholder="Entrez votre ville"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>

              {/* Country */}
              <div className="mt-3 space-y-1">
                <BaseLabel title="Pays" />
                <div className="relative">
                  <Controller
                    name="country"
                    control={control}
                    render={({ field, fieldState: { error } }) => (
                      <>
                        <BaseInput
                          {...field}
                          type="text"
                          placeholder="Entrez votre pays"
                          className="text-sm font-medium"
                          error={error?.message}
                        />
                      </>
                    )}
                  />
                </div>
              </div>
            </div>
          )}
        </form>
      </div>

      <CommonButton
        type="button"
        isLoading={isLoading}
        className="mb-10 mt-[30px] h-[38px] w-full"
        onClick={handleSubmit(onSubmit)}
      >
        <span className="text-base">Continuer</span>
      </CommonButton>
    </div>
  );
};

export default ResellerAccount;
