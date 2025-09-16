import { z } from "zod";

import { PHONE_NUMBER_REGEX } from "@/services/app/regex";
import {
  addressValidate,
  emailValidate,
  firstNameValidate,
  lastNameValidate,
  phoneNumberValidate,
  urlValidate,
} from "@/services/app/validate";

import { optionalEmpty } from "./contact";

export const personalWidgetSchema = z.object({
  title: z.string().min(1, "Champs requis."),
  url: z.string().min(1, "Champs requis.").url("URL invalide"),
});

export type PersonalWidgetFormValues = z.infer<typeof personalWidgetSchema>;

// Dynamic validation schema for add-social component
export const createAddSocialSchema = (socialMediaName?: string) => {
  const isPhoneType =
    socialMediaName === "WhatsApp" || socialMediaName === "Telephone";

  const isMailType = socialMediaName === "Mail";

  if (isPhoneType) {
    return z.object({
      name: z.string().min(1, "Champs requis."),
      url: phoneNumberValidate,
    });
  }

  if (isMailType) {
    return z.object({
      name: z.string().min(1, "Champs requis."),
      url: emailValidate,
    });
  }

  return z.object({
    name: z.string().min(1, "Champs requis."),
    url: urlValidate,
  });
};

export type AddSocialFormValues = z.infer<
  ReturnType<typeof createAddSocialSchema>
>;

export type UpdateWidgetFormValues = z.infer<
  ReturnType<typeof createAddSocialSchema>
>;

// Schema for exchange popup form
export const createExchangeSchema = z.object({
  firstName: firstNameValidate,
  lastName: lastNameValidate,
  phoneNumber: optionalEmpty(
    z
      .string()
      .trim()
      .max(25, "Le numéro de téléphone ne doit pas dépasser 25 chiffres")
      .regex(PHONE_NUMBER_REGEX, "Numéro de téléphone invalide"),
  ),

  email: optionalEmpty(
    z
      .string()
      .trim()
      .max(100, "L'email doit comporter moins de 100 caractères")
      .email("Adresse email invalide")
      .refine(
        (val) => {
          const [local] = val.split("@");
          return local.length <= 64;
        },
        {
          message: "Adresse email invalide",
        },
      ),
  ),
  address: addressValidate,
  meetingPlace: z.string().max(200, "Maximum 200 caractères.").optional(),
});

export type ExchangeFormValues = z.infer<typeof createExchangeSchema>;
