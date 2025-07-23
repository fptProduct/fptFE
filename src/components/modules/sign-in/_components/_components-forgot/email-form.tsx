import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";

interface EmailFormProps {
  register: UseFormRegister<any>;
  errors: any;
  setValue: UseFormSetValue<any>;
  watch: UseFormWatch<any>;
}

const EmailForm = ({ register, errors, setValue, watch }: EmailFormProps) => {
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
        error={errors.email?.message as string}
        value={watch("email")}
        setValue={setValue}
      />
    </div>
  );
};

export default EmailForm;
