import z from "zod";

export const prospectInfoSchema = z.object({
  name: z.string().min(1, "Champs requis."),
  phoneNumber: z.string().min(1, "Champs requis."),
  email: z.string().min(1, "Champs requis."),
  place: z.string().min(1, "Champs requis."),
});

export const complementaryInfoSchema = z.object({
  businessName: z.string().min(1, "Champs requis."),
  address: z.string().min(1, "Champs requis."),
  siret: z.string().min(1, "Champs requis."),
  job: z.string().min(1, "Champs requis."),
  companyName: z.string().min(1, "Champs requis."),
  linkWeb: z.string().min(1, "Champs requis.").url("URL invalide"),
});

export const noteInfoSchema = z.object({
  note: z.string().optional(),
});

export const editPaginationSchema = z.object({
  number: z.string().min(1, "Champs requis."),
});

export type ProspectInfoSchemaFormValues = z.infer<typeof prospectInfoSchema>;
export type ComplementaryInfoSchemaFormValues = z.infer<
  typeof complementaryInfoSchema
>;
export type NoteInfoSchemaFormValues = z.infer<typeof noteInfoSchema>;

export type EditPaginationSchemaFormValues = z.infer<
  typeof editPaginationSchema
>;
