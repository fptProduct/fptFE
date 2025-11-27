import z from "zod";

import { createExchangeSchema } from "../create-glowave/_components/validate-input";

export const complementaryInfoSchema = z.object({
  companyName: z.string().optional().or(z.literal("")),
  companyAddress: z.string().optional().or(z.literal("")),
  companySiret: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || val === "" || /^\d+$/.test(val), {
      message: "Le SIRET ne doit contenir que des chiffres",
    }),
  companyPosition: z.string().optional().or(z.literal("")),
  companyWeb: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || val === "" || z.string().url().safeParse(val).success,
      {
        message: "URL invalide",
      },
    ),
});

export const noteInfoSchema = z.object({
  note: z.string().optional(),
});

export const editPaginationSchema = z.object({
  number: z.string().min(1, "Champs requis."),
});

export type ProspectInfoSchemaFormValues = z.infer<typeof createExchangeSchema>;
export type ComplementaryInfoSchemaFormValues = z.infer<
  typeof complementaryInfoSchema
>;
export type NoteInfoSchemaFormValues = z.infer<typeof noteInfoSchema>;

export type EditPaginationSchemaFormValues = z.infer<
  typeof editPaginationSchema
>;
