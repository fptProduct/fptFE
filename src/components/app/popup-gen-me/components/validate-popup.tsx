import { z } from "zod";

export const createProfileSchema = z.object({
  name: z
    .string()
    .min(1, "Champs requis.")
    .max(25, "Le titre ne doit pas dépasser 25 caractères"),
  bio: z
    .string()
    .min(1, "Champs requis.")
    .max(80, "La bio ne doit pas dépasser 80 caractères"),
  avatar: z.any().optional(),
});

export const createNameModeSchema = z.object({
  name: z.string().min(1, "Champs requis."),
});

export type CreateProfileFormValues = z.infer<typeof createProfileSchema>;
export type CreateNameModeFormValues = z.infer<typeof createNameModeSchema>;
