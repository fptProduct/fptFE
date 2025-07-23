import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

import { BaseFormProps } from "@/services/forgot-password/type";

const ResetForm = ({ register, errors, setValue, watch }: BaseFormProps) => {
  const handleSetValue = (name: string, value: string) => {
    setValue(name as "email" | "verificationCode" | "newPassword", value);
  };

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
          error={errors.verificationCode?.message}
          value={watch("verificationCode")}
          setValue={handleSetValue}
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
          error={errors.newPassword?.message}
          value={watch("newPassword")}
          setValue={handleSetValue}
        />
      </div>
    </>
  );
};

export default ResetForm;
