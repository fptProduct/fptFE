import { useState } from "react";
import { useForm } from "react-hook-form";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";

import mark from "@/assets/mask.svg";

interface SignInFormProps {
  onVerified: (email: string) => void;
}

const SignInForm = ({ onVerified }: SignInFormProps) => {
  const [showVerification, setShowVerification] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting: isLoading },
    setValue,
    watch,
  } = useForm();

  const onSubmit = async (data: any) => {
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
      <img src={mark} alt="GloWave Logo" className="mb-1 size-10" />

      {/* Title */}
      <p className="mb-8 text-xl">Quelle est votre adresse e-mail ?</p>

      {/* Form */}
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-2">
          <BaseLabel title="Adresse email" />
          <BaseInput
            {...register("email", {
              required: "Champs requis.",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Adresse email invalide",
              },
            })}
            type="text"
            placeholder="Votre adresse email"
            error={errors.email?.message as string}
            value={watch("email")}
            setValue={setValue}
            disabled={showVerification}
          />
        </div>

        {showVerification && (
          <div className="mt-4 space-y-2">
            <BaseLabel title="Code d'inscription – Nous venons de l'envoyer à votre adresse e-mail" />
            <BaseInput
              {...register("verificationCode", {
                required: "Champs requis.",
              })}
              type="text"
              placeholder="Coller ou taper le code"
              error={errors.verificationCode?.message as string}
              value={watch("verificationCode")}
              setValue={setValue}
            />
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
