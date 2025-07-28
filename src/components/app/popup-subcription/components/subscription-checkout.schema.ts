import { z } from "zod";

import { cardExpiryVal } from "@/lib/utils";

const IBAN_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z0-9]{1,30}$/;

export const cardCheckoutSchema = z
  .object({
    cardType: z.string().min(1, "Champs requis"),

    cardNumber: z
      .string()
      .min(1, "Champs requis")
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      .refine((val) => Payment.fns.validateCardNumber(val), {
        message: "Numéro de carte invalide",
      }),

    cardExpirationDate: z
      .string()
      .min(1, "Champs requis")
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
          message: "Format de date d'expiration invalide",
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
          message: "La carte est expirée",
        },
      )
      .refine(
        (val) => {
          const exp = cardExpiryVal(val);
          const thisYear = new Date().getFullYear();
          return exp.year <= thisYear + 50;
        },
        {
          message: "L'année d'expiration est trop éloignée",
        },
      ),

    cardCVV: z
      .string()
      .min(1, "Champs requis")
      .min(3, "Le code CVC est requis")
      .max(4, "Le code CVC est trop long"),

    cardHolder: z.string().min(1, "Champs requis"),

    promoCode: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const isValidCVC = Payment.fns.validateCardCVC(data.cardCVV, data.cardType);
    if (!isValidCVC) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["cardCVV"],
        message: "Le CVC est invalide pour ce type de carte",
      });
    }
  });

export type CardCheckoutFormValues = z.infer<typeof cardCheckoutSchema>;

export const sepaCheckoutSchema = z.object({
  sepaIban: z
    .string()
    .min(1, "Champs requis")
    .refine((val) => IBAN_REGEX.test(val.replace(/\s/g, "")), {
      message: "IBAN invalide",
    }),
  sepaHolder: z.string().min(1, "Champs requis"),
  sepaPromoCode: z.string().optional(),
});

export type SepaCheckoutFormValues = z.infer<typeof sepaCheckoutSchema>;
