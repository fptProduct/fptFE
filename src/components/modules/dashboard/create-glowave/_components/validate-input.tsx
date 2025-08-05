import { z } from "zod";

export const personalWidgetSchema = z.object({
  title: z.string().min(1, "Champs requis."),
  url: z.string().min(1, "Champs requis.").url("URL invalide"),
});

export type PersonalWidgetFormValues = z.infer<typeof personalWidgetSchema>;

// Dynamic validation schema for add-social component
export const createAddSocialSchema = (socialMediaName?: string) => {
  const isPhoneType =
    socialMediaName === "WhatsApp" || socialMediaName === "Téléphone";

  if (isPhoneType) {
    return z.object({
      name: z.string().min(1, "Champs requis."),
      url: z
        .string()
        .min(1, "Champs requis.")
        .regex(/^\+?[1-9]\d{7,11}$/, "Numéro de téléphone invalide")
        .max(15, "Max 15 caractères"),
    });
  }

  return z.object({
    name: z.string().min(1, "Champs requis."),
    url: z.string().min(1, "Champs requis.").url("URL invalide"),
  });
};

// Validation schema for update widget component
export const createUpdateWidgetSchema = (socialMediaName?: string) => {
  const isPhoneType =
    socialMediaName === "WhatsApp" || socialMediaName === "Téléphone";

  if (isPhoneType) {
    return z.object({
      name: z.string().min(1, "Champs requis."),
      url: z
        .string()
        .min(1, "Champs requis.")
        .regex(/^\+?[1-9]\d{7,11}$/, "Numéro de téléphone invalide")
        .max(15, "Max 15 caractères"),
    });
  }

  return z.object({
    name: z.string().min(1, "Champs requis."),
    url: z.string().min(1, "Champs requis.").url("URL invalide"),
  });
};

export type AddSocialFormValues = z.infer<
  ReturnType<typeof createAddSocialSchema>
>;

export type UpdateWidgetFormValues = z.infer<
  ReturnType<typeof createUpdateWidgetSchema>
>;
