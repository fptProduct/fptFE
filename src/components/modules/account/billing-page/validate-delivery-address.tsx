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
  phoneNumberValidate,
  postalCodeValidate,
} from "@/services/app/validate";
import { optionalEmpty } from "@/utils/optional-empty-validation";

export const deliveryAddressSchema = z.object({
  firstName: firstNameValidate,
  lastName: lastNameValidate,
  companyName: optionalEmpty(companyNameValidate),
  address: addressValidate,
  additionalAddress: optionalEmpty(additionalAddressValidate),
  country: countryValidate,
  city: cityValidate,
  postalCode: postalCodeValidate.min(1, "Champ requis"),
  email: emailValidate,
  phone: phoneNumberValidate.min(1, "Champ requis"),
});

export type DeliveryAddressFormValues = z.infer<typeof deliveryAddressSchema>;
