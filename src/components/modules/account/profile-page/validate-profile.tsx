import z from "zod";

import {
  additionalAddressValidate,
  addressValidate,
  cityValidate,
  companyNameValidate,
  countryValidate,
  emailValidate,
  firstNameValidate,
  lastNameValidate,
  postalCodeValidate,
} from "@/services/app/validate";
import { optionalEmpty } from "@/utils/optional-empty-validation";

export const profileSchema = z.object({
  firstName: firstNameValidate,
  lastName: lastNameValidate,
  companyName: optionalEmpty(companyNameValidate),
  address: optionalEmpty(addressValidate),
  additionalAddress: optionalEmpty(additionalAddressValidate),
  country: optionalEmpty(countryValidate),
  city: optionalEmpty(cityValidate),
  postalCode: optionalEmpty(postalCodeValidate),
});

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Champs requis."),
    newPassword: z.string().min(1, "Champs requis."),

    confirmPassword: z.string().min(1, "Champs requis."),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas.",
    path: ["confirmPassword"],
  });

export const confirmPasswordSchema = z.object({
  password: z.string().min(1, "Champs requis."),
});

export const confirmEmailSchema = z.object({
  email: emailValidate,
  code: z.string().min(1, "Champs requis"),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
export type PasswordFormValues = z.infer<typeof passwordSchema>;
export type ConfirmPasswordFormValues = z.infer<typeof confirmPasswordSchema>;
export type ConfirmEmailFormValues = z.infer<typeof confirmEmailSchema>;
