import z from "zod";

// import { NAME_REGEX } from "@/services/app/regex";

export const cardPVCPreviewModelSchema = z.object({
  name: z
    .string()
    .min(1, "Champs requis")
    .max(25, "Le titre ne doit pas dépasser 25 caractères"),
  // .regex(
  //   NAME_REGEX,
  //   "Le nom ne peut pas contenir de chiffres ni de caractères spéciaux",
  // ),
  subtitle: z
    .string()
    // .min(1, "Champs requis")
    .max(25, "La bio ne doit pas dépasser 25 caractères"),
});

export type CardPVCPreviewModelFormValues = z.infer<
  typeof cardPVCPreviewModelSchema
>;
