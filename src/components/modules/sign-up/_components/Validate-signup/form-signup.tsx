import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

const signupSchema = z.object({
  firstName: z.string().min(1, "Champs requis."),
  lastName: z.string().min(1, "Champs requis."),
  company: z.string().min(1, "Champs requis."),
  password: z
    .string()
    .min(1, "Champs requis.")
    .min(8, "Le mot de passe doit contenir au moins 8 caractères"),
});

type FormValues = z.infer<typeof signupSchema>;
import { AppActions } from "@/services/app/actions";
import { RouteNames } from "@/services/app/route-names";
import { UserActions } from "@/services/user/actions";

const FormSignup = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting: isLoading },
  } = useForm<FormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      company: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  // Helper function to convert setValue to the expected type

  const onSubmit = async () => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Inscription réussie!", {
        description: "Votre compte a été créé avec succès",
      });
      // Navigate to profile page
      AppActions.setAccessToken("token");
      UserActions.setState({ user: { _id: "id" } as any });
      navigate(RouteNames.DashBoard);
      localStorage.setItem("check", JSON.stringify(true));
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
                  <span className="absolute right-2 top-2 text-[10px] font-medium text-lavenderGray opacity-40">
                    {field.value.length}/30
                  </span>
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
                  <span className="absolute right-2 top-2 text-[10px] font-medium text-lavenderGray opacity-40">
                    {field.value.length}/30
                  </span>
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
              name="company"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder="Entrez le nom de votre entreprise"
                    error={error?.message}
                  />
                  <span className="absolute right-2 top-2 text-[10px] font-medium text-lavenderGray opacity-40">
                    {field.value.length}/50
                  </span>
                </>
              )}
            />
          </div>
        </div>

        {/* Password */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Définir un mot de passe" />
          <div className="relative">
            <Controller
              name="password"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="password"
                    placeholder="Entrez le mot de passe"
                    error={error?.message}
                  />
                  <span className="absolute right-2 top-2 text-[10px] font-medium text-lavenderGray opacity-40">
                    {field.value.length}/30
                  </span>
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

export default FormSignup;
