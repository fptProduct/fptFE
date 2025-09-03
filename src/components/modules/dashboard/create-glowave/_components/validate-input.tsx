import { z } from "zod";

import { URL_REGEX } from "@/services/app/regex";

export const personalWidgetSchema = z.object({
  title: z.string().min(1, "Champs requis."),
  url: z.string().min(1, "Champs requis.").url("URL invalide"),
});

export type PersonalWidgetFormValues = z.infer<typeof personalWidgetSchema>;

// Dynamic validation schema for add-social component
export const createAddSocialSchema = (socialMediaName?: string) => {
  const isPhoneType =
    socialMediaName === "WhatsApp" || socialMediaName === "Téléphone";

  const isMailType = socialMediaName === "Mail";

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

  if (isMailType) {
    return z.object({
      name: z.string().min(1, "Champs requis."),
      url: z.string().min(1, "Champs requis.").email("Email invalide"),
    });
  }

  return z.object({
    name: z.string().min(1, "Champs requis."),
    url: z
      .string()
      .min(1, "Champs requis.")
      .regex(
        URL_REGEX,
        "Veuillez saisir une URL valide (ex. https://example.com)",
      ),
  });
};

// export const createUpdateWidgetSchema = (socialMediaName?: string) => {
//   const isPhoneType =
//     socialMediaName === "WhatsApp" || socialMediaName === "Téléphone";

//   const isMailType = socialMediaName === "Mail";

//   if (isPhoneType) {
//     return z.object({
//       name: z.string().min(1, "Champs requis."),
//       url: z
//         .string()
//         .min(1, "Champs requis.")
//         .regex(/^\+?[1-9]\d{7,11}$/, "Numéro de téléphone invalide")
//         .max(15, "Max 15 caractères"),
//     });
//   }

//   if (isMailType) {
//     return z.object({
//       name: z.string().min(1, "Champs requis."),
//       url: z.string().min(1, "Champs requis.").email("Email invalide"),
//     });
//   }

//   // Default: URL
//   return z.object({
//     name: z.string().min(1, "Champs requis."),
//     url: z
//       .string()
//       .min(1, "Champs requis.")
//       .regex(
//         URL_REGEX,
//         "Veuillez saisir une URL valide (ex. https://example.com)",
//       ),
//   });
// };

export type AddSocialFormValues = z.infer<
  ReturnType<typeof createAddSocialSchema>
>;

export type UpdateWidgetFormValues = z.infer<
  ReturnType<typeof createAddSocialSchema>
>;
