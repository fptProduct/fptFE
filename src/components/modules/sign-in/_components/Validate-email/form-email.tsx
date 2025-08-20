import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";

import logo from "@/assets/Logo.svg";

const emailSchema = z.object({
  email: z.string().min(1, "Champs requis.").email("Adresse email invalide"),
  code: z.string().min(1, "Champs requis."),
});

type FormValues = z.infer<typeof emailSchema>;

interface SignInFormProps {
  isVerification: boolean;
  setIsVerification: (show: boolean) => void;
  setUserEmail: (email: string) => void;
  setShowVerification: (show: boolean) => void;
  setCurrentStage: (stage: "email" | "signin" | "recommended") => void;
}

const EmailForm = ({
  setUserEmail,
  setShowVerification,
  isVerification,
  setIsVerification,
  setCurrentStage,
}: SignInFormProps) => {
  // Remove local showVerification state, use prop from parent instead

  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
    getValues,
    trigger,
  } = useForm<FormValues>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
      code: "",
    },
  });

  const handleSubmitEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const isValid = await trigger("email");
    if (isValid) {
      console.log(getValues("email"));
      setIsVerification(true);
      setUserEmail(getValues("email"));
      setShowVerification(true);
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      console.log("data:", data);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setCurrentStage("recommended");
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center px-8 md:w-[400px] md:px-0">
      {/* Logo */}
      <img src={logo} alt="GloWave Logo" className="mb-1 size-10" />

      {/* Title */}
      {isVerification ? (
        <p className="mb-8 text-xl">Vérifiez votre adresse e-mail</p>
      ) : (
        <p className="mb-8 text-xl">Quelle est votre adresse e-mail ?</p>
      )}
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
                    disabled={isVerification}
                    isShowClear={!isVerification}
                  />
                </>
              )}
            />
          </div>
        </div>

        {isVerification && (
          <div className="mt-4 space-y-2">
            <BaseLabel title="Code d'inscription – Nous venons de l'envoyer à votre adresse e-mail" />
            <div className="relative">
              <Controller
                name="code"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <BaseInput
                      {...field}
                      type="text"
                      placeholder="Coller ou taper le code"
                      error={error?.message}
                    />
                  </>
                )}
              />
            </div>
          </div>
        )}
        {isVerification ? (
          <ButtonPrimary
            title="Continuer"
            className="mt-8 w-full px-5 py-2 text-base"
            type="submit"
            isLoading={isLoading}
          />
        ) : (
          <ButtonPrimary
            title="Se connecter"
            className="mt-8 w-full px-5 py-2 text-base"
            type="button"
            isLoading={isLoading}
            onClick={handleSubmitEmail}
          />
        )}

        {/* Note */}
        {/* <p className="mt-4 text-center text-sm font-medium text-lavenderGray">
          En vous inscrivant, vous acceptez nos{" "}
          <a href="#" className="font-medium underline">
            conditions d'utilisation
          </a>{" "}
          et{" "}
          <a href="#" className="font-medium underline">
            notre politique de confidentialité
          </a>
          .
        </p> */}
        {/* Change email link */}
        {/* <p className="mt-[20px] text-center text-sm font-medium text-white underline">
          Changer l’adresse email
        </p> */}
      </form>
    </div>
  );
};

export default EmailForm;
