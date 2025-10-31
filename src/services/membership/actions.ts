import axios from "@/lib/axios";

import { MembershipEndPoints } from "./constants";
import {
  CancelMembershipResponse,
  MembershipOverviewResponse,
  MembershipRequest,
  MembershipResponse,
  PreviewChangeMembershipRequest,
  PreviewChangeMembershipResponse,
} from "./types";

export const MembershipActions = {
  BuyMembership: async (data: MembershipRequest) => {
    const res = await axios.post<MembershipResponse>(
      MembershipEndPoints.BuyMembership,
      data,
    );
    return res.data;
  },

  GetMembership: async () => {
    const res = await axios.get<MembershipOverviewResponse>(
      MembershipEndPoints.GetMembership,
    );
    return res.data;
  },

  // Preview change membership
  PreviewChangeMembership: async (params: PreviewChangeMembershipRequest) => {
    const res = await axios.get<PreviewChangeMembershipResponse>(
      MembershipEndPoints.PreviewChange,
      {
        params: {
          newPriceId: params.newPriceId,
          newQuantity: params.newQuantity,
        },
      },
    );
    return res.data;
  },

  // Update membership
  UpdateMembership: async (data: PreviewChangeMembershipRequest) => {
    const res = await axios.post<MembershipResponse>(
      MembershipEndPoints.UpdateMembership,
      data,
    );
    return res.data;
  },

  // Cancel membership
  CancelMembership: async () => {
    const res = await axios.post<CancelMembershipResponse>(
      MembershipEndPoints.CancelMembership,
    );
    return res.data;
  },

  // Register trial
  RegisterTrial: async () => {
    const res = await axios.post<MembershipResponse>(
      MembershipEndPoints.RegisterTrial,
    );
    return res.data;
  },
};
