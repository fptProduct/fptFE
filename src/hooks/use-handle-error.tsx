import toast from "react-hot-toast";
import { AxiosError } from "axios";
import { useTranslations } from "use-intl";

import { getFormErrors, handleError as handleErrorUtil } from "@/utils";

const useHandleError = () => {
  const t = useTranslations();

  const handleError = (error: any) => {
    if (error instanceof AxiosError) {
      const data = error.response?.data;

      if (Array.isArray(data?.errors) && data.errors.length > 0) {
        const errors = getFormErrors(error);
        errors.forEach((e) => {
          toast.error(t(e.key));
        });
        return;
      }

      if (data?.key && data?.message && !Array.isArray(data?.errors)) {
        toast.error(t(data.key));
        return;
      }
    }

    handleErrorUtil(error, undefined, t);
  };

  return handleError;
};

export default useHandleError;
