import z from "zod";

import { NAME_REGEX } from "@/services/app/regex";

export const profileSchema = z.object({
  firstName: z
    .string()
    .min(1, "Champ requis.")
    .min(2, "Le prénom doit comporter au moins 2 caractères")
    .max(50, "Le prénom doit comporter moins de 50 caractères")

    // handle first name cannot contain numbers or special characters
    .regex(
      NAME_REGEX,
      "Le prénom ne peut pas contenir de chiffres ni de caractères spéciaux",
    ),
  lastName: z
    .string()
    .min(1, "Champ requis.")
    .min(2, "Le nom doit comporter au moins 2 caractères")
    .max(50, "Le nom doit comporter moins de 50 caractères")
    .regex(
      NAME_REGEX,
      "Le prénom ne peut pas contenir de chiffres ni de caractères spéciaux",
    ),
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
