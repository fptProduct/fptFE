import toast from "react-hot-toast";
import { useTranslations } from "use-intl";

import { getFormErrors } from "@/utils";

const useHandleError = () => {
  const t = useTranslations();

  const handleError = (error: any) => {
    const errors = getFormErrors(error);
    if (errors.length) {
      errors.map((e) => {
        toast.error(t(e.key));
        // console.log(e);
      });
    } else {
      handleError(error);
    }
  };

  return handleError;
};

export default useHandleError;
