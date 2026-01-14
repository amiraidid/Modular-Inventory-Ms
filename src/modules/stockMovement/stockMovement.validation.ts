import z, { number, string } from "zod";

const stockMovementSchema = z.object({
    inventoryItemId: string(),
    type: string(),
    quantity: number(),
    reason: string(),
});

export type createStockMovementDto = z.infer<typeof stockMovementSchema>;

const updatestockMovementSchema = z.object({
    inventoryItemId: string().optional(),
    quantity: number().optional(),
    type: string().optional(),
    reason: string().optional(),
});

export type updateStockMovementDto = z.infer<typeof updatestockMovementSchema>;