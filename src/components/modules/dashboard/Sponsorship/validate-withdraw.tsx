import z from "zod";

export const withdrawSchema = z.object({
  amount: z
    .string()
    .min(1, "Champ requis")
    .refine(
      (val) => {
        const numValue = parseFloat(val);
        return !isNaN(numValue) && numValue > 0;
      },
      {
        message: "Le montant doit être un nombre positif",
      },
    )
    .refine(
      (val) => {
        const numValue = parseFloat(val);
        return numValue >= 10;
      },
      {
        message: "Le montant minimum est de 10€",
      },
    ),
});

export type WithdrawFormValues = z.infer<typeof withdrawSchema>;
