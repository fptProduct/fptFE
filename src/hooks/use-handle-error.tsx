import { useTranslations } from "use-intl";

import { setGeneralErrorsOrHandleError } from "@/utils";

const useHandleError = () => {
  const t = useTranslations();

  const handleError = (error: any) => {
    setGeneralErrorsOrHandleError(error, t);
  };

  return handleError;
};

export default useHandleError;
