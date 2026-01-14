import z, { number, string, date } from "zod";

const stockReservationSchema = z.object({
	inventoryItemId: string(),
	orderId: string(),
	customerId: string(),
	quantity: number().min(1),
	expiresAt: date(),
});

export type createStockReservationDto = z.infer<typeof stockReservationSchema>;

const updateStockReservationSchema = z.object({
	inventoryItemId: string().optional(),
	orderId: string().optional(),
	customerId: string().optional(),
	quantity: number().min(1).optional(),
	expiresAt: date().optional(),
});

export type updateStockReservationDto = z.infer<typeof updateStockReservationSchema>;
