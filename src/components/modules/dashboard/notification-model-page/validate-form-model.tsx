import z from "zod";

export const notificationModelSchema = z.object({
  title: z
    .string()
    .min(1, "Champs requis.")
    .max(40, "Le titre ne doit pas dépasser 40 caractères"),
  content: z
    .string()
    .min(1, "Champs requis.")
    .max(120, "La bio ne doit pas dépasser 120 caractères"),
  attached: z.any().optional(),
});

export type NotificationModelFormValues = z.infer<
  typeof notificationModelSchema
>;
