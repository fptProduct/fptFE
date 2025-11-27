import z from "zod";

import {
  additionalAddressValidate,
  companyNameValidate,
  emailValidate,
  firstNameValidate,
  lastNameValidate,
  phoneNumberValidate,
  postalCodeValidate,
} from "@/services/app/validate";
import { optionalEmpty } from "@/utils/optional-empty-validation";

export const deliveryAddressSchema = z.object({
  firstName: firstNameValidate,
  lastName: lastNameValidate,
  companyName: optionalEmpty(companyNameValidate),
  address: z
    .string()
    .trim()
    .min(1, "Champ requis")
    .max(200, "L'adresse doit comporter moins de 200 caractères"),
  additionalAddress: optionalEmpty(additionalAddressValidate),
  country: z
    .string()
    .trim()
    .min(1, "Champ requis")
    .max(100, "Le pays doit comporter moins de 100 caractères"),
  city: z
    .string()
    .trim()
    .min(1, "Champ requis")
    .max(100, "La ville doit comporter moins de 100 caractères"),
  postalCode: postalCodeValidate.min(1, "Champ requis"),
  email: emailValidate,
  phone: phoneNumberValidate.min(1, "Champ requis"),
});

export type DeliveryAddressFormValues = z.infer<typeof deliveryAddressSchema>;
