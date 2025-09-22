import z from "zod";
export const optionalEmpty = (schema: z.ZodString) =>
  z
    .union([schema, z.literal("")])
    .transform((v) => (v === "" ? undefined : v))
    .optional();
