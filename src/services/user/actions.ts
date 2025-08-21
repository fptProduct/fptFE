import axios from "@/lib/axios";

import { AppActions } from "../app/actions";

import { UserEndPoints } from "./constants";
import { useUserStores } from "./stores";
import { IUserResponse, IUserUpdate } from "./types";

export const UserActions = {
  setState: useUserStores.setState,
  getState: useUserStores.getState,

  GetMe: async () => {
    const res = await axios.get<IUserResponse>(UserEndPoints.GetMe);
    return res.data;
  },

  UpdateMe: async (data: IUserUpdate) => {
    const res = await axios.put<IUserResponse>(UserEndPoints.UpdateMe, data);
    return res.data;
  },

  Logout: () => {
    UserActions.setState({ user: null });
    AppActions.logout();
  },
};
