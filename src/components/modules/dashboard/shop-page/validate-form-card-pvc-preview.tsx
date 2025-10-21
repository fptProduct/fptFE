import z from "zod";

export const cardPVCPreviewModelSchema = z.object({
  name: z
    .string()
    .min(1, "Champs requis")
    .max(25, "Le titre ne doit pas dépasser 25 caractères"),
  subtitle: z
    .string()
    .min(1, "Champs requis")
    .max(25, "La bio ne doit pas dépasser 25 caractères"),
});

export type CardPVCPreviewModelFormValues = z.infer<
  typeof cardPVCPreviewModelSchema
>;
