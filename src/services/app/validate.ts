import { z } from "zod";

import {
  NAME_REGEX,
  PHONE_NUMBER_REGEX,
  POSTAL_CODE_REGEX,
  URL_REGEX,
} from "@/services/app/regex";

export const emailValidate = z
  .string()
  .trim()
  .min(1, "Champs requis")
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
  );

export const firstNameValidate = z
  .string()
  .trim()
  .min(1, "Champ requis")
  .min(2, "Le prénom doit comporter au moins 2 caractères")
  .max(25, "Le prénom doit comporter moins de 25 caractères")

  // handle first name cannot contain numbers or special characters
  .regex(
    NAME_REGEX,
    "Le prénom ne peut pas contenir de chiffres ni de caractères spéciaux",
  );

export const lastNameValidate = z
  .string()
  .trim()
  .min(1, "Champ requis")
  .min(2, "Le nom doit comporter au moins 2 caractères")
  .max(25, "Le nom doit comporter moins de 25 caractères")

  // handle last name cannot contain numbers or special characters
  .regex(
    NAME_REGEX,
    "Le nom ne peut pas contenir de chiffres ni de caractères spéciaux",
  );

export const companyNameValidate = z
  .string()
  .trim()
  .min(2, "Le nom de l'entreprise doit comporter au moins 2 caractères")
  .max(100, "Le nom de l'entreprise doit comporter moins de 100 caractères")
  .or(z.literal(""));

export const addressValidate = z
  .string()
  .trim()
  .max(200, "L'adresse doit comporter moins de 200 caractères");

export const additionalAddressValidate = z
  .string()
  .trim()
  .max(200, "L'adresse complémentaire doit comporter moins de 200 caractères");

export const countryValidate = z
  .string()
  .trim()
  .max(100, "Le pays doit comporter moins de 100 caractères");

export const cityValidate = z
  .string()
  .trim()
  .max(100, "La ville doit comporter moins de 100 caractères");

export const postalCodeValidate = z
  .string()
  .trim()
  .regex(POSTAL_CODE_REGEX, "Code postal invalide.")
  .or(z.literal(""));

export const phoneNumberValidate = z
  .string()
  .trim()
  .min(1, "Champs requis")
  .max(25, "Le numéro de téléphone ne doit pas dépasser 25 chiffres")
  .regex(PHONE_NUMBER_REGEX, "Numéro de téléphone invalide");

export const urlValidate = z
  .string()
  .trim()
  .min(1, "Champs requis")
  .max(100, "L'URL doit comporter moins de 100 caractères")
  .regex(URL_REGEX, "Veuillez saisir une URL valide (ex. https://example.com)");

export const profileGlowaveSchema = z.object({
  avatar: z.any().optional(),
  name: z
    .string()
    .trim()
    .min(1, "Le titre est requis")
    .max(25, "Le titre ne doit pas dépasser 25 caractères"),
  bio: z
    .string()
    .trim()
    .max(80, "La bio ne doit pas dépasser 80 caractères")
    .optional(),
});
