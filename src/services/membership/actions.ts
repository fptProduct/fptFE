import axios from "@/lib/axios";

import { MembershipEndPoints } from "./constants";
import {
  CancelMembershipResponse,
  GetBillingInfoByUrlResponse,
  GetBillingInfoResponse,
  GetPaymentMethodResponse,
  GetPreviewBuyMembershipRequest,
  GetPreviewBuyMembershipResponse,
  MembershipOverviewResponse,
  MembershipRequest,
  MembershipResponse,
  PreviewChangeMembershipRequest,
  PreviewChangeMembershipResponse,
  UpdatePaymentMethodRequest,
  UpdatePaymentMethodResponse,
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

  // Get payment method
  GetPaymentMethod: async () => {
    const res = await axios.get<GetPaymentMethodResponse>(
      MembershipEndPoints.GetPaymentMethod,
    );
    return res.data;
  },

  // Update payment method
  UpdatePaymentMethod: async (data: UpdatePaymentMethodRequest) => {
    const res = await axios.post<UpdatePaymentMethodResponse>(
      MembershipEndPoints.UpdatePaymentMethod,
      data,
    );
    return res.data;
  },

  // Get Billing infomation
  GetBillingInfo: async () => {
    const res = await axios.get<GetBillingInfoResponse>(
      MembershipEndPoints.GetBillingInfo,
    );
    return res.data;
  },

  //// Get Billing infomation by url Stripe
  GetBillingInfoByUrl: async () => {
    const res = await axios.get<GetBillingInfoByUrlResponse>(
      MembershipEndPoints.GetBillingInfoByUrl,
    );
    return res.data;
  },

  // Register free
  RegisterFree: async () => {
    const res = await axios.post<MembershipOverviewResponse>(
      MembershipEndPoints.RegisterFree,
    );
    return res.data;
  },

  // Get preview buy membership
  GetPreviewBuyMembership: async (params: GetPreviewBuyMembershipRequest) => {
    const res = await axios.get<GetPreviewBuyMembershipResponse>(
      MembershipEndPoints.GetPreviewBuyMembership,
      {
        params: {
          priceId: params.priceId,
          totalExtraGlowaves: params.totalExtraGlowaves,
          couponCode: params.couponCode,
        },
      },
    );
    return res.data;
  },
};
