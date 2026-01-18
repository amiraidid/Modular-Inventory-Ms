import z, { string } from "zod";

const productSchema = z.object({
    sku: string(),
    name: string().min(3),
    description: string(),
    unit_of_measure: string(),
    categoryId: string(),
    supplierId: string().optional(),
});

export type createProductSchemaDto = z.infer<typeof productSchema>;


const updateProductSchema = z.object({
    sku: string().optional(),
    name: string().min(3).optional(),
    description: string().optional(),
    unit_of_measure: string().optional(),
    categoryId: string().optional(),
    supplierId: string().optional()
});

export type updateProductDto = z.infer<typeof updateProductSchema>