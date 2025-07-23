import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

import { BaseFormProps } from "@/services/forgot-password/type";

const EmailForm = ({ register, errors, setValue, watch }: BaseFormProps) => {
  const handleSetValue = (name: string, value: string) => {
    setValue(name as "email" | "verificationCode" | "newPassword", value);
  };

  return (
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
        error={errors.email?.message}
        value={watch("email")}
        setValue={handleSetValue}
      />
    </div>
  );
};

export default EmailForm;
