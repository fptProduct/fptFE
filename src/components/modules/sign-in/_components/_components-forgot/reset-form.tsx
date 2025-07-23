import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

interface ResetFormProps {
  register: UseFormRegister<any>;
  errors: any;
  setValue: UseFormSetValue<any>;
  watch: UseFormWatch<any>;
}

const ResetForm = ({ register, errors, setValue, watch }: ResetFormProps) => {
  return (
    <>
      <div className="space-y-2">
        <BaseLabel title="Code de réinitialisation – Nous venons de l'envoyer à votre adresse e-mail" />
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

      <div className="mt-4 space-y-2">
        <BaseLabel title="Définir un mot de passe" />
        <BaseInput
          {...register("newPassword", {
            required: "Champs requis.",
            minLength: {
              value: 8,
              message: "Le mot de passe doit contenir au moins 8 caractères",
            },
          })}
          type="password"
          placeholder="Votre nouveau mot de passe"
          error={errors.newPassword?.message as string}
          value={watch("newPassword")}
          setValue={setValue}
        />
      </div>
    </>
  );
};

export default ResetForm;
