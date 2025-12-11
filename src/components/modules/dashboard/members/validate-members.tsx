import z from "zod";

export const inviteUserSchema = z.object({
  email: z.string().min(1, "Champ requis"),
});

export type InviteUserFormValues = z.infer<typeof inviteUserSchema>;
