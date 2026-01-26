import type { ISuccessApi } from "../app/types";
import { Statistics } from "../dashboard/types";
import { TimeType } from "../statistics/types";
import {
  CommissionType,
  PVCProductItem,
  TransactionItem,
  TransactionListRequest,
  TransactionStatus,
  TransactionType,
} from "../transaction/types";

export type IUserResponse = ISuccessApi<IUser>;

export type IUser = {
  _id: string;
  email: string;
  name: string;
  avatar: string;
  referralCode: string;
  isUpdatedProfile: false;
  additionalAddress: string;
  address: string;
  city: string;
  companyName: string;
  country: string;
  firstName: string;
  lastName: string;
  postalCode: string;
  isMembership: false;
  isInMembershipTeam: false;
  hasRegisteredTrial: false;
  kycStatus: "PENDING" | "APPROVED" | "REJECTED";
  allowTrial: false;
  isVerified: false;
  team: string;
  userId: string;
  role: string;
  totalGlowaveCreated: number;
  notificationCreated: number;
  totalGlowaveTemplateCreated: number;
  notificationUnreadCount: number;
  notificationSetting: {
    glowaveEmail: boolean;
    glowaveFCM: boolean;
    referralEmail: boolean;
    referralFCM: boolean;
    exchangeEmail: boolean;
    exchangeFCM: boolean;
  };
  adminRole: "ADMIN" | "MONITOR";
  isSaleAccount: boolean;
  userType: "C" | "R";
  stripeDiscount: [
    {
      paymentType: "MONTHLY" | "YEARLY";
      discount: number;
    },
  ];
  tier: "FREE" | "BASIC" | "PREMIUM";
};

export type IUserUpdate = {
  firstName: string;
  lastName: string;
  companyName?: string | null;
  address?: string | null;
  additionalAddress?: string | null;
  country?: string | null;
  city?: string | null;
  postalCode?: string | null;
  referralParent?: string | null;
  acceptNotification?: boolean;
};

export type BuyMemberShipRequest = {
  totalGlowave: string;
  days: string;
};

export type BuyMemberShip = {
  team: string;
  user: string;
  totalGlowave: number;
  usedGlowave: number;
  expiredAt: string;
  isCancelSubscription: boolean;
  isTrial: boolean;
  voucher: string | null;
  amount: number;
  _id: string;
};

export type BuyMemberShipResponse = {
  status: number;
  message: string;
  data: BuyMemberShip;
};

export type DeleteUserResponse = {
  status: number;
  message: string;
};

export type UpdateEmailResponse = {
  status: number;
  message: string;
  payload: string;
};

export type NotificationSettingRequest = {
  glowaveEmail: boolean;
  glowaveFCM: boolean;
  referralEmail: boolean;
  referralFCM: boolean;
  exchangeEmail: boolean;
  exchangeFCM: boolean;
};

export type NotificationSettingResponse = ISuccessApi<{
  notificationSetting: NotificationSettingRequest;
  _id: string;
}>;

// get Notication

export type SendType =
  | "GLOWAVE_NEWS"
  | "SYSTEM_NEWS"
  | "NEW_EXCHANGE"
  | "NEW_FOLLOWER"
  | "REFERAL_REWARD"
  | "SYSTEM_MARKETING";

export type NotificationItem = {
  _id: string;
  notification: {
    _id: string;
    sendType: SendType;
    title: string;
    description: string;
    content?: string;
  };
  sendData: {
    glowave: string;
    user: string;
  };
  isRead: boolean;
  createdAt: string;
};

export type GetNotificationRequest = {
  limit: number;
  page: number;
  glowave?: string;
};

export type GetNotificationResponse = {
  status: number;
  message: string;
  payload: {
    data: NotificationItem[];
    total: number;
  };
};

// get notification glowave
export type NotificationGlowaveItem = {
  _id: string;
  title: string;
  description: string;
  content: string;
  sendAt: string;
};

export type GetNotificationGlowaveRequest = {
  limit: number;
  page: number;
};

export type GetNotificationGlowaveResponse = {
  status: number;
  message: string;
  payload: {
    data: NotificationGlowaveItem[];
    total: number;
  };
};

// read notification
export type ReadNotificationResponse = {
  status: number;
  message: string;
  payload: {
    notificationId: string;
    unreadCount: number;
  };
};

// get wallet
export type GetWalletResponse = {
  status: number;
  message: string;
  payload: {
    _id: string;
    wallet: number;
  };
};

// get referral
export type ReferralItem = {
  _id: string;
  email: string;
  createdAt: string;
  firstName: string;
  lastName: string;
  userId: string;
  membership: {
    totalGlowave: number;
    expiredAt: string;
    pricing: number;
  };
};
export type GetReferralRequest = {
  limit: number;
  page: number;
};
export type GetReferralResponse = {
  status: number;
  message: string;
  payload: {
    data: ReferralItem[];
    total: number;
  };
};

// get referral commission
export type ReferralCommissionItem = {
  _id: string;
  orderId: string;
  type: TransactionType;
  commissionType: CommissionType;
  transactionParent: TransactionItem;
  user: {
    _id: string;
    email: string;
    userId: string;
    firstName: string;
    lastName: string;
  };
  status: TransactionStatus;
  originalAmount: number;
  amount: number;
  pvcProducts: PVCProductItem[];
  createdAt: string;
};
export type GetReferralCommissionRequest = TransactionListRequest;

export type GetReferralCommissionResponse = {
  status: number;
  message: string;
  payload: {
    data: ReferralCommissionItem[];
    total: number;
    totalAmount: number;
  };
};

// referral statistics
export type ReferralStatisticsRequest = {
  timeType?: TimeType;
  startAt?: string;
  endAt?: string;
  timeValue?: string;
  all?: "true" | "false";
};

export type ReferralStatisticsResponse = {
  status: number;
  message: string;
  payload: Statistics;
};

// commission statistics
export type CommissionsStatisticsRequest = ReferralStatisticsRequest;
export type CommissionsStatisticsResponse = ReferralStatisticsResponse;

// create delivery address
export type DeliveryAddress = {
  _id: string;
  user: string;
  firstName: string;
  lastName: string;
  companyName: string;
  address: string;
  additionalAddress: string;
  country: string;
  city: string;
  postalCode: string;
  email: string;
  phone: string;
  isDefault: boolean;
};

export type CreateDeliveryAddressRequest = {
  firstName: string;
  lastName: string;
  companyName?: string;
  address: string;
  additionalAddress?: string;
  country: string;
  city: string;
  postalCode: string;
  email: string;
  phone: string;
  isDefault?: boolean;
};

export type CreateDeliveryAddressResponse = {
  status: number;
  message: string;
  payload: DeliveryAddress;
};

export type GetDeliveryAddressResponse = {
  status: number;
  message: string;
  payload: {
    data: DeliveryAddress[];
    total: number;
  };
};

// get delivery address detail
export type GetDeliveryAddressDetailResponse = {
  status: number;
  message: string;
  payload: DeliveryAddress;
};

// update delivery address
export type UpdateDeliveryAddressRequest = {
  firstName: string;
  lastName: string;
  companyName?: string | null;
  address: string;
  additionalAddress?: string | null;
  country: string;
  city: string;
  postalCode: string;
  email: string;
  phone: string;
  isDefault?: boolean;
};

export type UpdateDeliveryAddressResponse = CreateDeliveryAddressResponse;

// delete delivery address

export type DeleteDeliveryAddressRequest = {
  addressIds: string[];
};
export type DeleteDeliveryAddressResponse = {
  status: number;
  message: string;
  payload: {
    deletedCount: number;
  };
};

// in progress commission for sale
export type InProgressCommissionForSaleRequest = {
  limit: number;
  page: number;
};

export type InProgressCommissionForSaleItem = TransactionItem;

export type InProgressCommissionForSaleResponse = {
  status: number;
  message: string;
  payload: {
    data: InProgressCommissionForSaleItem[];
    total: number;
    totalAmount: number;
  };
};
