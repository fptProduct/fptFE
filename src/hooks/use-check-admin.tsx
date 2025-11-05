import { useEffect, useState } from "react";

import { axiosWithoutInterceptor } from "@/lib/axios";
import { AppActions } from "@/services/app/actions";
import { UserEndPoints } from "@/services/user/constants";
import { IUserResponse } from "@/services/user/types";

const useCheckAdmin = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      const tokenAdmin = AppActions.getAdminToken();
      if (!tokenAdmin) {
        setIsAdminMode(false);
        return;
      }

      try {
        const res = await axiosWithoutInterceptor.get<IUserResponse>(
          UserEndPoints.GetMe,
          {
            headers: {
              Authorization: `Bearer ${tokenAdmin}`,
            },
          },
        );

        if (res.data.payload.adminRole) {
          setIsAdminMode(true);
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        setIsAdminMode(false);
      }
    };

    checkAdmin();
  }, []);

  return isAdminMode;
};

export default useCheckAdmin;
