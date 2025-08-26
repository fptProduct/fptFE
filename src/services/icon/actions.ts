import axios from "@/lib/axios";

import { IconEndPoints } from "./constants";
import { IconResponse } from "./types";

export const IconActions = {
  GetListIcon: async (isDefault: boolean = true) => {
    const res = await axios.get<IconResponse>(IconEndPoints.GetListIcons, {
      params: {
        isDefault,
      },
    });
    return res.data;
  },
};
