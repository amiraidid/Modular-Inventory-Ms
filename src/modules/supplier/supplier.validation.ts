import z, { string } from "zod";

export const supplierSchema = z.object({
    name: string().min(3),
    email: string().email(),
    phone: string(),
    address: string(),
})

export type CreateSupplierDto = z.infer<typeof supplierSchema>;

export const updateSupplierSchema = z.object({
    name: string().min(3).optional(),
    email: string().email().optional(),
    phone: string().optional(),
    address: string().optional(),
})

export type UpdateSupplierDto = z.infer<typeof updateSupplierSchema>;

