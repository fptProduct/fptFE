import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";

import Simple from "@/assets/Simple.svg";
import { AppActions } from "@/services/app/actions";
import { RouteNames } from "@/services/app/route-names";
import { UserActions } from "@/services/user/actions";

const signInSchema = z.object({
  email: z.string().min(1, "Champs requis").email("Adresse email invalide"),
  password: z.string().min(1, "Champs requis"),
});

type FormValues = z.infer<typeof signInSchema>;

const SignInForm = () => {
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
  } = useForm<FormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Connexion réussie!", {
        description: "Vous êtes maintenant connecté",
      });
      console.log("Login success:", data);

      // Store user data in localStorage
      AppActions.setAccessToken("token");
      UserActions.setState({ user: { _id: "id" } as any });
      navigate(RouteNames.DashBoard);
      localStorage.setItem("check", JSON.stringify(false));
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
                  />
                </>
              )}
            />
          </div>
        </div>

        <div className="mt-3">
          <BaseLabel title="Mot de passe" />
          <div className="relative">
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="password"
                    placeholder="Votre mot de passe"
                    error={error?.message}
                  />
                </>
              )}
            />
          </div>
        </div>

        <ButtonPrimary
          title="Se connecter"
          className="mt-8 w-full px-5 py-2"
          type="submit"
          isLoading={isLoading}
        />

        <div className="mt-4 text-center">
          <Link
            to={RouteNames.forgotPass}
            className="text-sm text-lavenderGray transition-colors hover:text-white"
          >
            Mot de passe oublié ?
          </Link>
        </div>
      </form>
    </div>
  );
};

export default SignInForm;
