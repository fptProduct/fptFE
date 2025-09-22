import axios from "@/lib/axios";

import { MesageTopicEndPoints } from "./constants";
import { GetMessageTopicResponse } from "./types";

export const MessageTopicActions = {
  GetMessageTopic: async () => {
    const res = await axios.post<GetMessageTopicResponse>(
      MesageTopicEndPoints.GetMessageTopic,
    );
    return res.data;
  },
};
