import z, { number, string } from "zod";

export const inventoryItemSchema = z.object({
    quantity: number(),
    reservedQty: number(),
    productId: string(),
    warehouseId: string(),
});

export type createInventoryItemDto = z.infer<typeof inventoryItemSchema>;

const updateInventoryItemSchema = z.object({
    quantity: number().optional(),
    reservedQty: number().optional(),
    productId: string().optional(),
    warehouseId: string().optional(),
});

export type updateInventoryItemDto = z.infer<typeof updateInventoryItemSchema>;