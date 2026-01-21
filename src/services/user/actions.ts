import axios from "@/lib/axios";

import { AppActions } from "../app/actions";

import { UserEndPoints } from "./constants";
import { useUserStores } from "./stores";
import {
  BuyMemberShipRequest,
  BuyMemberShipResponse,
  CommissionsStatisticsRequest,
  CommissionsStatisticsResponse,
  CreateDeliveryAddressRequest,
  CreateDeliveryAddressResponse,
  DeleteDeliveryAddressRequest,
  DeleteUserResponse,
  GetDeliveryAddressDetailResponse,
  GetDeliveryAddressResponse,
  GetNotificationGlowaveRequest,
  GetNotificationGlowaveResponse,
  GetNotificationRequest,
  GetNotificationResponse,
  GetReferralCommissionRequest,
  GetReferralCommissionResponse,
  // GetReferralCommissionRequest,
  // GetReferralCommissionResponse,
  GetReferralRequest,
  GetReferralResponse,
  GetWalletResponse,
  InProgressCommissionForSaleRequest,
  InProgressCommissionForSaleResponse,
  IUserResponse,
  IUserUpdate,
  NotificationSettingRequest,
  NotificationSettingResponse,
  ReadNotificationResponse,
  ReferralStatisticsRequest,
  ReferralStatisticsResponse,
  UpdateDeliveryAddressRequest,
  UpdateDeliveryAddressResponse,
} from "./types";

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

  BuyMemberShip: async (data: BuyMemberShipRequest) => {
    const res = await axios.post<BuyMemberShipResponse>(
      UserEndPoints.BuyMemberShip,
      data,
    );
    return res.data;
  },

  DeleteMe: async () => {
    const res = await axios.delete<DeleteUserResponse>(UserEndPoints.DeleteMe);
    return res.data;
  },

  Logout: () => {
    UserActions.setState({ user: null });
    AppActions.logout();
  },

  SendCodeUpdateEmail: async (email: string) => {
    const res = await axios.post(UserEndPoints.SendCodeUpdateEmail, {
      email,
    });
    return res.data;
  },

  VerifyNewEmail: async (email: string, code: string) => {
    const res = await axios.post(UserEndPoints.VerifyNewEmail, {
      email,
      code,
    });
    return res.data;
  },

  NotificationSetting: async (data: NotificationSettingRequest) => {
    const res = await axios.put<NotificationSettingResponse>(
      UserEndPoints.NotificationSetting,
      data,
    );
    return res.data;
  },

  GetNotifications: async (data: GetNotificationRequest) => {
    const res = await axios.get<GetNotificationResponse>(
      UserEndPoints.GetNotifications,
      {
        params: data,
      },
    );
    return res.data;
  },

  GetNotificationGlowave: async (
    glowaveID: string,
    data: GetNotificationGlowaveRequest,
  ) => {
    const res = await axios.get<GetNotificationGlowaveResponse>(
      UserEndPoints.GetNotificationGlowave.replace(":glowaveid", glowaveID),
      {
        params: data,
      },
    );
    return res.data;
  },
  ReadNotifications: async (id: string, glowaveId?: string) => {
    const res = await axios.put<ReadNotificationResponse>(
      UserEndPoints.ReadNotifications.replace(":id", id),
      undefined,
      {
        params: { glowaveId },
      },
    );
    return res.data;
  },

  GetWallet: async () => {
    const res = await axios.get<GetWalletResponse>(UserEndPoints.GetWallet);
    return res.data;
  },

  GetReferrals: async (data: GetReferralRequest) => {
    const res = await axios.get<GetReferralResponse>(
      UserEndPoints.GetReferrals,
      {
        params: data,
      },
    );
    return res.data;
  },

  GetReferralsNonMembership: async (data: GetReferralRequest) => {
    const res = await axios.get<GetReferralResponse>(
      UserEndPoints.GetReferralsNonMembership,
      {
        params: data,
      },
    );
    return res.data;
  },

  GetReferralCommission: async (data: GetReferralCommissionRequest) => {
    const res = await axios.get<GetReferralCommissionResponse>(
      UserEndPoints.GetReferralCommission,
      {
        params: data,
      },
    );
    return res.data;
  },

  ReferralStatistics: async (data: ReferralStatisticsRequest) => {
    const res = await axios.get<ReferralStatisticsResponse>(
      UserEndPoints.ReferralStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  CommissionsStatistics: async (data: CommissionsStatisticsRequest) => {
    const res = await axios.get<CommissionsStatisticsResponse>(
      UserEndPoints.CommissionsStatistics,
      {
        params: data,
      },
    );
    return res.data;
  },

  CreateDeliveryAddress: async (data: CreateDeliveryAddressRequest) => {
    const res = await axios.post<CreateDeliveryAddressResponse>(
      UserEndPoints.CreateDeliveryAddress,
      data,
    );
    return res.data;
  },

  GetDeliveryAddress: async () => {
    const res = await axios.get<GetDeliveryAddressResponse>(
      UserEndPoints.GetDeliveryAddress,
    );
    return res.data;
  },

  GetDeliveryAddressDetail: async (id: string) => {
    const res = await axios.get<GetDeliveryAddressDetailResponse>(
      UserEndPoints.GetDeliveryAddressDetail.replace(":id", id),
    );
    return res.data;
  },

  UpdateDeliveryAddress: async (
    id: string,
    data: UpdateDeliveryAddressRequest,
  ) => {
    const res = await axios.put<UpdateDeliveryAddressResponse>(
      UserEndPoints.UpdateDeliveryAddress.replace(":id", id),
      data,
    );
    return res.data;
  },

  DeleteDeliveryAddress: async (data: DeleteDeliveryAddressRequest) => {
    const res = await axios.delete(UserEndPoints.DeleteDeliveryAddress, {
      data,
    });
    return res.data;
  },

  GetInProgressCommissionForSale: async (
    data: InProgressCommissionForSaleRequest,
  ) => {
    const res = await axios.get<InProgressCommissionForSaleResponse>(
      UserEndPoints.GetInProgressCommissionForSale,
      {
        params: data,
      },
    );
    return res.data;
  },
};
