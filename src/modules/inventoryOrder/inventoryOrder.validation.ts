import z, { string } from "zod";

export const inventoryOrderItemSchema = z.object({
	productId: z.string().min(1),
	warehouseId: z.string().min(1),
	quantity: z.number().int().positive(),
	unitPrice: z.number().positive()
});


export const inventoryOrderSchema = z.object({
	externalRef: string().optional(),
	customerId: string(),
	status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'EXPIRED']).optional(),
	orderItems: z.array(inventoryOrderItemSchema).min(1)
});

export type createInventoryOrderDto = z.infer<typeof inventoryOrderSchema>;

export const updateInventoryOrderSchema = z.object({
	externalRef: string().optional(),
	customerId: string().optional(),
	status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'EXPIRED']).optional(),
});

export type updateInventoryOrderDto = z.infer<typeof updateInventoryOrderSchema>;
