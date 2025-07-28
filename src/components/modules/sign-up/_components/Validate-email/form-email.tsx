import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";

import logo from "@/assets/Logo.svg";

const emailSchema = z.object({
  email: z.string().min(1, "Champs requis.").email("Adresse email invalide"),
  verificationCode: z.string().min(1, "Champs requis.").optional(),
});

type FormValues = z.infer<typeof emailSchema>;

interface SignInFormProps {
  onVerified: (email: string) => void;
}

const SignInForm = ({ onVerified }: SignInFormProps) => {
  const [showVerification, setShowVerification] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
  } = useForm<FormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
      verificationCode: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (!showVerification) {
        setShowVerification(true);
      } else {
        // Call onVerified with the email when verification is successful
        onVerified(data.email);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center px-8 md:w-[400px] md:px-0">
      {/* Logo */}
      <img src={logo} alt="GloWave Logo" className="mb-1 size-10" />

      {/* Title */}
      <p className="mb-8 text-xl">Quelle est votre adresse e-mail ?</p>

      {/* Form */}
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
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
                    placeholder="Votre adresse email"
                    error={error?.message}
                    disabled={showVerification}
                  />
                  <span className="absolute right-2 top-2 text-[10px] font-medium text-lavenderGray opacity-40">
                    {field.value.length}/50
                  </span>
                </>
              )}
            />
          </div>
        </div>

        {showVerification && (
          <div className="mt-4 space-y-2">
            <BaseLabel title="Code d'inscription – Nous venons de l'envoyer à votre adresse e-mail" />
            <div className="relative">
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <BaseInput
                      {...field}
                      type="text"
                      placeholder="Coller ou taper le code"
                      error={error?.message}
                      disabled={showVerification}
                    />
                    <span className="absolute right-2 top-2 text-[10px] font-medium text-lavenderGray opacity-40">
                      {field.value.length}/50
                    </span>
                  </>
                )}
              />
            </div>
          </div>
        )}

        <ButtonPrimary
          title={showVerification ? "Continuer" : "Continuer avec l'e-mail"}
          className="mt-8 w-full px-5 py-2 text-base"
          type="submit"
          isLoading={isLoading}
        />

        {/* Note */}
        <p className="mt-4 text-center text-sm font-medium text-lavenderGray">
          En vous inscrivant, vous acceptez nos{" "}
          <a href="#" className="font-medium underline">
            conditions d'utilisation
          </a>{" "}
          et{" "}
          <a href="#" className="font-medium underline">
            notre politique de confidentialité
          </a>
          .
        </p>
      </form>
    </div>
  );
};

export default SignInForm;
