import z from "zod";

export const shipmentItemSchema = z.object({
  orderItemId: z.string().min(1),
  quantity: z.number().int().positive(),
});

export const shipmentSchema = z.object({
  inventoryOrderId: z.string().min(1),
  carrier: z.string().min(1).optional(),
  trackingCode: z.string().min(1).optional(),
  status: z.enum(["PENDING", "SHIPPED", "DELIVERED", "FAILED"]).optional(),
  shippedAt: z.coerce.date().optional(),
  items: z.array(shipmentItemSchema).min(1),
});

export type createShipmentDto = z.infer<typeof shipmentSchema>;

export const updateShipmentSchema = z.object({
  carrier: z.string().min(1).optional(),
  trackingCode: z.string().min(1).optional(),
  status: z.enum(["PENDING", "SHIPPED", "DELIVERED", "FAILED"]).optional(),
  shippedAt: z.coerce.date().optional(),
});

export type updateShipmentDto = z.infer<typeof updateShipmentSchema>;
