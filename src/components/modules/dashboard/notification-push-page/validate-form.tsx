import z from "zod";

export const notificationPushSchema = z.object({
  title: z
    .string()
    .min(1, "Champs requis.")
    .max(40, "Le titre ne doit pas dépasser 40 caractères"),
  description: z
    .string()
    .min(1, "Champs requis.")
    .max(120, "La bio ne doit pas dépasser 120 caractères"),
  content: z.string().optional(), // Rich text content from TipTap editor
});

export type NotificationPushFormValues = z.infer<typeof notificationPushSchema>;
