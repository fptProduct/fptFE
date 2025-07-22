import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

const AddressProfile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navgivate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm();

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      toast.success("Adresse enregistrée!", {
        description: "Votre adresse a été enregistrée avec succès",
      });
    } catch (error) {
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
      <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
        {/* Address */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Adresse" />
          <BaseInput
            {...register("address", {
              required: "Champs requis.",
            })}
            type="text"
            placeholder="Entrez votre adresse"
            error={errors.address?.message as string}
            setValue={setValue}
          />
        </div>

        {/* Additional Address */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Complément d'adresse (facultatif)" />
          <BaseInput
            {...register("additionalAddress")}
            type="text"
            placeholder="Entrez votre complément d'adresse"
            error={errors.additionalAddress?.message as string}
            setValue={setValue}
          />
        </div>

        {/* Postal Code */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Code postal" />
          <BaseInput
            {...register("postalCode", {
              required: "Champs requis.",
              pattern: {
                value: /^\d{5}$/,
                message: "Code postal invalide",
              },
            })}
            type="text"
            placeholder="Entrez votre code postal"
            error={errors.postalCode?.message as string}
            setValue={setValue}
          />
        </div>

        {/* City */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Ville" />
          <BaseInput
            {...register("city", {
              required: "Champs requis.",
            })}
            type="text"
            placeholder="Entrez votre ville"
            error={errors.city?.message as string}
            setValue={setValue}
          />
        </div>

        {/* Country */}
        <div className="mt-3 space-y-2">
          <BaseLabel title="Pays" />
          <BaseInput
            {...register("country", {
              required: "Champs requis.",
            })}
            type="text"
            placeholder="Entrez votre pays"
            error={errors.country?.message as string}
            setValue={setValue}
          />
        </div>
        <div onClick={() => navgivate("/subscription")}>
          <ButtonPrimary
            title="Continuer"
            className="mt-8 w-full px-5 py-2"
            type="submit"
            isLoading={isLoading}
          />
        </div>
      </form>
    </div>
  );
};

export default AddressProfile;
