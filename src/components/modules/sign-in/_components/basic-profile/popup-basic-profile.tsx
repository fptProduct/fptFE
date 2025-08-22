import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import { NAME_REGEX } from "@/services/app/regex";

const signupSchema = z.object({
  firstName: z
    .string()
    .min(1, "Champ requis.")
    .min(2, "Le prénom doit comporter au moins 2 caractères")
    .max(50, "Le prénom doit comporter moins de 50 caractères")

    // handle first name cannot contain numbers or special characters
    .regex(
      NAME_REGEX,
      "Le prénom ne peut pas contenir de chiffres ni de caractères spéciaux",
    ),
  lastName: z
    .string()
    .min(1, "Champ requis.")
    .min(2, "Le nom doit comporter au moins 2 caractères")
    .max(50, "Le nom doit comporter moins de 50 caractères")

    // handle last name cannot contain numbers or special characters
    .regex(
      NAME_REGEX,
      "Le nom ne peut pas contenir de chiffres ni de caractères spéciaux",
    ),
  companyName: z
    .string()
    .min(2, "Le nom de l'entreprise doit comporter au moins 2 caractères")
    .max(100, "Le nom de l'entreprise doit comporter moins de 100 caractères")
    .optional()
    .or(z.literal("")),
});

export type BasicProfileFormValues = z.infer<typeof signupSchema>;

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
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      companyName: "",
    },
  });

  const onSubmit = async (data: BasicProfileFormValues) => {
    setBasicProfile({
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      companyName: data.companyName?.trim(),
    });
    onComplete();
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center px-4 md:w-[400px] md:px-0">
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
          <BaseLabel title="Entreprise" />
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
        <ButtonPrimary
          title="Continuer"
          className="mt-8 w-full px-5 py-2"
          type="submit"
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default PopupBasicProfile;
