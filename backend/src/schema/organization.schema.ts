import * as z from "zod"

export const createOrganizationSchema = z.object({
    name: z.string().trim().min(1, "Organization name is required")
})

export const updateOrganizationSchema = createOrganizationSchema.pick({name: true})

export const organizationIdParamsSchema = z.object({
  id: z.string()
    .regex(/^[1-9]\d*$/, "Invalid organization ID")
    .refine((id) => Number.isSafeInteger(Number(id)), "Invalid organization ID"),
});
