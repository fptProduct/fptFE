import z from "zod";

export const inviteUserSchema = z.object({
  email: z.string().min(1, "Champs requis."),
});

export type InviteUserFormValues = z.infer<typeof inviteUserSchema>;
