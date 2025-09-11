import z from "zod";

import {
  additionalAddressValidate,
  addressValidate,
  cityValidate,
  companyNameValidate,
  countryValidate,
  firstNameValidate,
  lastNameValidate,
  postalCodeValidate,
} from "@/components/app/validate-common";

export const profileSchema = z.object({
  firstName: firstNameValidate,
  lastName: lastNameValidate,
  companyName: companyNameValidate,
  address: addressValidate,
  additionalAddress: additionalAddressValidate,
  country: countryValidate,
  city: cityValidate,
  postalCode: postalCodeValidate,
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
  email: z.string().min(1, "Champs requis."),
  verificationCode: z.string().min(1, "Champs requis."),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;
export type PasswordFormValues = z.infer<typeof passwordSchema>;
export type ConfirmPasswordFormValues = z.infer<typeof confirmPasswordSchema>;
export type ConfirmEmailFormValues = z.infer<typeof confirmEmailSchema>;
