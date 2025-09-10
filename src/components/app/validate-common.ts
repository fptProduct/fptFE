import { z } from "zod";

import { NAME_REGEX, POSTAL_CODE_REGEX } from "@/services/app/regex";

export const emailValidate = z
  .string()
  .min(1, "Champs requis.")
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
  .min(1, "Champ requis.")
  .min(2, "Le prénom doit comporter au moins 2 caractères")
  .max(25, "Le prénom doit comporter moins de 25 caractères")

  // handle first name cannot contain numbers or special characters
  .regex(
    NAME_REGEX,
    "Le prénom ne peut pas contenir de chiffres ni de caractères spéciaux",
  );

export const lastNameValidate = z
  .string()
  .min(1, "Champ requis.")
  .min(2, "Le nom doit comporter au moins 2 caractères")
  .max(25, "Le nom doit comporter moins de 25 caractères")

  // handle last name cannot contain numbers or special characters
  .regex(
    NAME_REGEX,
    "Le nom ne peut pas contenir de chiffres ni de caractères spéciaux",
  );

export const companyNameValidate = z
  .string()
  .min(2, "Le nom de l'entreprise doit comporter au moins 2 caractères")
  .max(100, "Le nom de l'entreprise doit comporter moins de 100 caractères")
  .optional()
  .or(z.literal(""));

export const addressValidate = z
  .string()
  .max(200, "L'adresse doit comporter moins de 200 caractères");

export const additionalAddressValidate = z
  .string()
  .max(200, "L'adresse complémentaire doit comporter moins de 200 caractères");

export const countryValidate = z
  .string()
  .max(100, "Le pays doit comporter moins de 100 caractères");

export const cityValidate = z
  .string()
  .max(100, "La ville doit comporter moins de 100 caractères");

export const postalCodeValidate = z
  .string()
  .regex(POSTAL_CODE_REGEX, "Code postal invalide.")
  .or(z.literal(""));
