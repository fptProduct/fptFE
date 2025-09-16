import { z } from "zod";

import { profileGlowaveSchema } from "@/services/app/validate";

export const createNameModeSchema = z.object({
  name: z.string().min(1, "Champs requis."),
});

export type CreateProfileFormValues = z.infer<typeof profileGlowaveSchema>;
export type CreateNameModeFormValues = z.infer<typeof createNameModeSchema>;
