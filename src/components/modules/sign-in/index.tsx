import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";

import Simple from "@/assets/Simple.svg";
import { RouteNames } from "@/services/app/route-names";

interface FormValues {
  email: string;
  password: string;
}

const SignInForm = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting: isLoading },
    setValue: setFormValue,
    watch,
  } = useForm<FormValues>();

  // Convert setValue to match BaseInput's expected type
  const setValue = (name: string, value: string) => {
    setFormValue(name as keyof FormValues, value);
  };

  const onSubmit = async (data: FormValues) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Connexion réussie!", {
        description: "Vous êtes maintenant connecté",
      });
      console.log("Login success:", data);
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue", {
        description: "Veuillez réessayer plus tard",
      });
    }
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center px-4 md:w-[400px] md:px-0">
      <div className="mb-5 text-center">
        <img src={Simple} alt="GloWave Logo" className="mx-auto mb-2 size-10" />
        <p className="mb-8 text-xl">Connectez-vous à GloWave</p>
      </div>

      {/* Form */}
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        <div className="mt-3 space-y-2">
          <BaseLabel title="Adresse email" />
          <BaseInput
            {...register("email", {
              required: "Champs requis",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Adresse email invalide",
              },
            })}
            type="text"
            placeholder="Votre adresse email"
            error={errors.email?.message}
            value={watch("email")}
            setValue={setValue}
          />
        </div>

        <div className="mt-3 space-y-2">
          <BaseLabel title="Mot de passe" />
          <BaseInput
            {...register("password", {
              required: "Champs requis",
            })}
            type="password"
            placeholder="Votre mot de passe"
            error={errors.password?.message}
            value={watch("password")}
            setValue={setValue}
          />
        </div>

        <ButtonPrimary
          title="Se connecter"
          className="mt-8 w-full px-5 py-2"
          type="submit"
          isLoading={isLoading}
        />

        <div className="mt-4 text-center">
          <button
            type="button"
            className="text-sm text-[#9D96B0] transition-colors hover:text-white"
            onClick={() => navigate(RouteNames.forgotPass)}
          >
            Mot de passe oublié ?
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;
