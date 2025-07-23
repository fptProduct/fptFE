import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import ButtonPrimary from "@/components/common/button-primary";

import Simple from "@/assets/Simple.svg";
import { RouteNames } from "@/services/app/route-names";

import EmailForm from "./_components-forgot/email-form";
import ResetForm from "./_components-forgot/reset-form";
import { FormValues } from "./_components-forgot/types";

const ForgotPass = () => {
  const navigate = useNavigate();
  const [showResetForm, setShowResetForm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting: isLoading },
    setValue,
    watch,
  } = useForm<FormValues>();

  const onSubmit = async () => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (!showResetForm) {
        // First step: Send verification code
        setShowResetForm(true);
        toast.success("Code envoyé!", {
          description: "Veuillez vérifier votre boîte de réception",
        });
      } else {
        // Second step: Reset password
        toast.success("Mot de passe réinitialisé!", {
          description:
            "Vous pouvez maintenant vous connecter avec votre nouveau mot de passe",
        });
        navigate(RouteNames.SignIn);
      }
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue", {
        description: "Veuillez réessayer plus tard",
      });
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center px-8 md:w-[400px] md:px-0">
      {/* Logo */}
      <img src={Simple} alt="GloWave Logo" className="mb-1 size-10" />

      {/* Title */}
      <p className="mb-8 text-xl">Réinitialiser le mot de passe</p>

      {/* Form */}
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        {!showResetForm ? (
          <EmailForm
            register={register}
            errors={errors}
            setValue={setValue}
            watch={watch}
          />
        ) : (
          <ResetForm
            register={register}
            errors={errors}
            setValue={setValue}
            watch={watch}
          />
        )}

        <ButtonPrimary
          title={
            showResetForm
              ? "Valider le nouveau mot de passe"
              : "Envoyer le code de réinitialisation"
          }
          className="mt-8 w-full px-5 py-2 text-base"
          type="submit"
          isLoading={isLoading}
        />

        <div className="mt-4 text-center">
          <button
            type="button"
            className="text-sm text-lavenderGray transition-colors hover:text-white"
            onClick={() => navigate(RouteNames.SignIn)}
          >
            Retour à la connexion
          </button>
        </div>
      </form>
    </div>
  );
};

export default ForgotPass;
