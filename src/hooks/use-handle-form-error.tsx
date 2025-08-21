import { UseFormReturn } from "react-hook-form";
import { useTranslations } from "use-intl";

import { setFormErrorsOrHandleError } from "@/utils";

const useHandleFormError = () => {
  const t = useTranslations();

  const handleError = (form: UseFormReturn<any>, error: any) => {
    setFormErrorsOrHandleError(error, form, t);
  };

  return handleError;
};

export default useHandleFormError;
