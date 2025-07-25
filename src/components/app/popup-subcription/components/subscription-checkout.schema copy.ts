import { z } from "zod";

import { cardExpiryVal } from "@/lib/utils";

const IBAN_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z0-9]{1,30}$/;

export const subscriptionCheckoutSchema = z
  .object({
    cardType: z.string().min(1, "Card type is required"),

    cardNumber: z
      .string()
      .min(1, "Card number is required")
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      .refine((val) => Payment.fns.validateCardNumber(val), {
        message: "Invalid card number",
      }),

    cardExpirationDate: z
      .string()
      .min(1, "Expiration date is required")
      .refine(
        (val) => {
          const exp = cardExpiryVal(val);
          return (
            exp &&
            !isNaN(exp.month) &&
            !isNaN(exp.year) &&
            exp.month >= 1 &&
            exp.month <= 12
          );
        },
        {
          message: "Invalid expiration date format",
        },
      )
      .refine(
        (val) => {
          const exp = cardExpiryVal(val);
          const now = new Date();
          const thisMonth = now.getMonth() + 1;
          const thisYear = now.getFullYear();

          return (
            exp.year > thisYear ||
            (exp.year === thisYear && exp.month >= thisMonth)
          );
        },
        {
          message: "Card is expired",
        },
      )
      .refine(
        (val) => {
          const exp = cardExpiryVal(val);
          const thisYear = new Date().getFullYear();
          return exp.year <= thisYear + 50;
        },
        {
          message: "Expiration year is too far in the future",
        },
      ),

    cardCVV: z.string().min(3, "CVC is required").max(4, "CVC too long"),

    cardHolder: z.string().min(1, "Cardholder name is required"),

    promoCode: z.string().optional(),
    // Thêm các trường SEPA
    sepaIban: z.string().optional(),
    sepaHolder: z.string().optional(),
    sepaPromoCode: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const isValidCVC = Payment.fns.validateCardCVC(data.cardCVV, data.cardType);
    if (!isValidCVC) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["cardCVV"],
        message: "CVC is invalid for this card type",
      });
    }
    // Nếu không nhập cardNumber (tức là chọn SEPA)
    if (!data.cardNumber) {
      if (
        !data.sepaIban ||
        !IBAN_REGEX.test(data.sepaIban.replace(/\s/g, ""))
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sepaIban"],
          message: "IBAN không hợp lệ",
        });
      }
      if (!data.sepaHolder) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["sepaHolder"],
          message: "Tên chủ tài khoản là bắt buộc",
        });
      }
    }
  });

export type SubscriptionCheckoutFormValues = z.infer<
  typeof subscriptionCheckoutSchema
>;
