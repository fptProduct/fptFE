import { NavigateFunction } from "react-router-dom";

import { RouteNames } from "@/services/app/route-names";
import { SendType } from "@/services/user/types";

export const readNotification = (
  type: SendType,
  glowaveId: string | undefined,
  navigate: NavigateFunction,
) => {
  switch (type) {
    case "GLOWAVE_NEWS": {
      navigate(RouteNames.Info.replace(":id", glowaveId as string));
      break;
    }
    case "SYSTEM_NEWS": {
      navigate(RouteNames.Info.replace(":id", glowaveId as string));
      break;
    }
    case "NEW_EXCHANGE": {
      navigate(
        `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
      );
      break;
    }
    case "NEW_FOLLOWER": {
      navigate(
        `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
      );
      break;
    }
    case "REFERAL_REWARD": {
      navigate(
        `${RouteNames.MesGloWave}/create?mode=glowave&edit=true&glowave_id=${glowaveId}`,
      );
      break;
    }
    default:
      navigate(RouteNames.DashBoard);
      break;
  }
};
