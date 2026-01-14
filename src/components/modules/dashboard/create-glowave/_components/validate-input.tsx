import { z } from "zod";

import { PHONE_NUMBER_REGEX } from "@/services/app/regex";
import {
  emailValidate,
  firstNameValidate,
  lastNameValidate,
  phoneNumberValidate,
  urlValidate,
} from "@/services/app/validate";

export const personalWidgetSchema = z.object({
  title: z.string().min(1, "Champ requis"),
  url: z.string().min(1, "Champ requis").url("URL invalide"),
});

export type PersonalWidgetFormValues = z.infer<typeof personalWidgetSchema>;

// Dynamic validation schema for add-social component
export const createAddSocialSchema = (socialMediaName?: string) => {
  const isPhoneType =
    socialMediaName === "WhatsApp" || socialMediaName === "Telephone";

  const isMailType = socialMediaName === "Mail";

  if (isPhoneType) {
    return z.object({
      name: z.string().min(1, "Champ requis"),
      url: phoneNumberValidate,
    });
  }

  if (isMailType) {
    return z.object({
      name: z.string().min(1, "Champ requis"),
      url: emailValidate,
    });
  }

  return z.object({
    name: z.string().min(1, "Champ requis"),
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
  phoneNumber: z
    .string()
    .trim()
    .max(25, "Le numéro de téléphone ne doit pas dépasser 25 chiffres")
    .regex(PHONE_NUMBER_REGEX, "Numéro de téléphone invalide")
    .or(z.literal("")),

  email: emailValidate,
  address: z
    .string()
    .trim()
    .max(200, "L'adresse doit comporter moins de 200 caractères")
    .or(z.literal("")),
  meetingPlace: z
    .string()
    .max(200, "Lieu de rencontre maximum 200 caractères")
    .or(z.literal("")),
});

export type ExchangeFormValues = z.infer<typeof createExchangeSchema>;
