// buy membership
export type MembershipRequest = {
  priceId: string;
  totalExtraGlowaves: number;
  paymentMethodType: "card" | "sepa_debit";
  couponCode?: string;
};

export type MembershipResponse = {
  status: number;
  message: string;
  payload: {
    subscriptionId: string;
    clientSecret: string;
  };
};

export const PRICE_IDS = {
  BASIC_MONTHLY: import.meta.env.VITE_BASIC_MONTHLY as string,
  PREMIUM_MONTHLY: import.meta.env.VITE_PREMIUM_MONTHLY as string,
  BASIC_YEARLY: import.meta.env.VITE_BASIC_YEARLY as string,
  PREMIUM_YEARLY: import.meta.env.VITE_PREMIUM_YEARLY as string,
} as const;

export type PriceId =
  | typeof PRICE_IDS.BASIC_MONTHLY
  | typeof PRICE_IDS.PREMIUM_MONTHLY
  | typeof PRICE_IDS.BASIC_YEARLY
  | typeof PRICE_IDS.PREMIUM_YEARLY;

export type PlanType = "basic" | "premium";
export type BillingType = "monthly" | "yearly";

export type PlanConfig = {
  planType: PlanType;
  billingType: BillingType;
  priceId: PriceId;
  price: number;
  displayPrice: string;
};

// preview change membership
export type PreviewChangeMembershipRequest = {
  newPriceId: PriceId;
  newQuantity: number;
};

export type PreviewChangeProration = {
  description: string;
  priceId: PriceId;
  quantity: number;
  amount: number;
  period: {
    start: string;
    end: string;
  };
};

export type PreviewChangeMembershipResponse = {
  status: number;
  code: number;
  message: string;
  payload: {
    currency: string;
    total: number;
    prorations: PreviewChangeProration[];
  };
};

//nextBilling
export type NextBilling = {
  priceId: string;
  totalGlowaves: number;
  extraGlowaves: number;
  extraUnitPrice: number;
  discountAmount?: number;
  pricing: number;
  amount: number;
  tier: "FREE" | "BASIC" | "PREMIUM";
  date: string;
};

// get membership
export type MembershipOverviewResponse = {
  status: number;
  code: number;
  message: string;
  payload: {
    _id: string;
    team: string;
    user: string;
    totalGlowave: number;
    usedGlowave: number;
    subscriptionExtraGlowaves?: number;
    expiredAt: string;
    isCancelSubscription: boolean;
    paymentType: "MONTHLY" | "YEARLY";
    status: "ACTIVE" | "INACTIVE";
    isTrial: boolean;
    pricing: number;
    voucher: string | null;
    amount: number;
    stripeSubscriptionId: string;
    stripePriceId: PriceId;
    subscriptionPriceId: PriceId;
    createdAt: string;
    tier: "FREE" | "BASIC" | "PREMIUM";
    nextBilling: NextBilling | null;
  };
};

// cancel membership
export type CancelMembershipResponse = {
  status: number;
  message: string;
  payload: {
    id: string;
  };
};

//register trial
export type RegisterTrialResponse = {
  status: number;
  message: string;
};

// Update payment method
export type GetPaymentMethodResponse = {
  status: number;
  message: string;
  payload: {
    clientSecret: string;
  };
};

export type UpdatePaymentMethodRequest = {
  paymentMethodId: string;
};

export type UpdatePaymentMethodResponse = {
  status: number;
  message: string;
};

// Get billing infomation
export type Address = {
  city: string;
  country: string;
  line1: string;
  line2: string;
  postal_code: string;
  state: string;
};

export type BillingDetail = {
  address: Address;
  email: string;
  name: string;
  phone: string;
  tax_id: string;
};

export type Card = {
  brand: string; // "Visa"
  check: {
    address_line1_check: string;
    address_postal_code_check: string;
    cvc_check: string;
  };
  country: string;
  display_brand: string;
  exp_month: number;
  exp_year: number;
  fingerprint: string;
  funding: string;
  generated_from: string;
  last4: string;
  networks: {
    available: string[];
    preferred: string;
  };
  regulated_status: string;
  three_d_secure_usage: {
    supported: boolean;
  };
  wallet: string;
};

export type Sepa = {
  bank_code: string;
  branch_code: string;
  country: string;
  fingerprint: string;
  generated_from: {
    change: string;
    setup_attempt: string;
  };
  last4: string;
};

export type GetBillingInfoResponse = {
  status: number;
  message: string;
  payload: {
    id: string;
    billing_details: BillingDetail;
    card: Card;
    sepa_debit: Sepa;
    created: number;
    customer: string;
    livemode: boolean;
    // metadata: {};
    type: string;
  };
};

export type GetBillingInfoByUrlResponse = {
  status: number;
  message: string;
  payload: {
    url: string;
  };
};

export type Lines = {
  description: string;
  quantity: number;
  unitAmount: number;
  amount: number;
  period: {
    start: string;
    end: string;
  };
};

export type GetPreviewBuyMembershipRequest = {
  priceId: PriceId;
  totalExtraGlowaves: number;
  couponCode: string;
};

export type GetPreviewBuyMembershipResponse = {
  status: number;
  message: string;
  payload: {
    priceId: string;
    name: string;
    tier: "FREE" | "BASIC" | "PREMIUM";
    paymentType: "MONTHLY" | "YEARLY";
    totalExtraGlowaves: number;
    currency: string;
    subtotal: number;
    totalDiscountAmounts: number;
    voucherApplied: boolean;
    total: number;
    lines: Lines[];
  };
};
