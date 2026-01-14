import z, { string } from "zod";

const inventoryOrderSchema = z.object({
	externalRef: string().optional(),
	customerId: string(),
	status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'EXPIRED']).optional(),
});

export type createInventoryOrderDto = z.infer<typeof inventoryOrderSchema>;

const updateInventoryOrderSchema = z.object({
	externalRef: string().optional(),
	customerId: string().optional(),
	status: z.enum(['PENDING', 'CONFIRMED', 'CANCELLED', 'EXPIRED']).optional(),
});

export type updateInventoryOrderDto = z.infer<typeof updateInventoryOrderSchema>;
