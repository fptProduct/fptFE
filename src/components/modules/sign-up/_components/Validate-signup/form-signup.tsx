import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Eye, EyeOff, User, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import { RouteNames } from "@/services/app/route-names";

// interface FormValues {
//   firstName: string;
//   lastName: string;
//   company: string;
//   password: string;
// }

const FormSignup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);


  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm();

  // Helper function to convert setValue to the expected type

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Inscription réussie!", {
        description: "Votre compte a été créé avec succès"
      });
      // Navigate to profile page
      navigate(RouteNames.Profile);
    } catch (error) {
      toast.error("Une erreur est survenue", {
        description: "Veuillez réessayer plus tard"
      });
    } finally {
      setIsLoading(false);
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
        <p className="text-sm text-[#9D96B0]">Parlez-nous un peu de vous.</p>
      </div>

      {/* Form */}
      <form className="w-full " onSubmit={handleSubmit(onSubmit)}>
        {/* First Name */}
        <div className="space-y-2 mt-3">
          <BaseLabel title="Prénom" />
          <BaseInput
            {...register("firstName", {
              required: "Champs requis."
            })}
            type="text"
            placeholder="Entrez votre prénom"
            error={errors.firstName?.message as string}
            setValue={setValue}
          />
        </div>

        {/* Last Name */}
        <div className="space-y-2 mt-3">
          <BaseLabel title="Nom" />
          <BaseInput
            {...register("lastName", {
              required: "Champs requis."
            })}
            type="text"
            placeholder="Entrez votre nom"

            error={errors.lastName?.message as string}
            setValue={setValue}
          />
        </div>

        {/* Company */}
        <div className="space-y-2 mt-3">
          <BaseLabel title="Entreprise" />
          <BaseInput
            {...register("company", {
              required: "Champs requis."
            })}
            type="text"
            placeholder="Entrez le nom de votre entreprise"
            error={errors.company?.message as string}
            setValue={setValue}
          />
        </div>

        {/* Password */}
        <div className="space-y-2 mt-3">
          <BaseLabel title="Définir un mot de passe" />
          <BaseInput
            {...register("password", {
              required: "Champs requis.",
            })}
            type="password"
            error={errors.password?.message as string}
            placeholder="Entrez le mot de passe"
            value={watch("password") || ""}
            setValue={setValue}
          />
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