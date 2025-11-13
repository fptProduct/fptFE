// buy membership
export type MembershipRequest = {
  priceId: string;
  totalGlowaves: number;
  paymentMethodType: "card" | "sepa_debit";
};

export type MembershipResponse = {
  status: number;
  message: string;
  payload: {
    subscriptionId: string;
    clientSecret: string;
  };
};

export type PriceId =
  | "price_1SDHDzBqUyG9ERI1WUXLJGjq" // Glowave Basic Monthly
  | "price_1SDHEdBqUyG9ERI1GheObSUh" // Glowave Premium Monthly
  | "price_1SDH2ABqUyG9ERI1sq01lrLT" // Glowave Basic Yearly
  | "price_1SDHAaBqUyG9ERI1m32ES89g"; // Glowave Premium Yearly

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
  amount: number;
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
    expiredAt: string;
    isCancelSubscription: boolean;
    paymentType: "MONTHLY" | "YEARLY";
    status: "ACTIVE" | "INACTIVE";
    isTrial: boolean;
    isCancelled: boolean;
    pricing: number;
    voucher: string | null;
    amount: number;
    stripeSubscriptionId: string;
    stripePriceId: PriceId;
    subscriptionPriceId: PriceId;
    createdAt: string;
    tier: "FREE" | "BASIC" | "PREMIUM";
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
