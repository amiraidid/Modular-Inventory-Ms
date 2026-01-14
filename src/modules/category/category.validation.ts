import z, { string } from "zod";

const categorySchema = z.object({
    name: string().min(3),
    slug: string(),
    description: string().optional(),
});

export type createCategoryDto = z.infer<typeof categorySchema>;


const updateCategory = z.object({
    name: string().min(3).optional(),
    slug: string().optional(),
    description: string().optional(),
});

export type updateCategoryDto = z.infer<typeof updateCategory>;