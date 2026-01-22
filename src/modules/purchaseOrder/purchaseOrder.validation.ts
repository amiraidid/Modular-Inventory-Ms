import z from "zod";
import { PurchaseOrderStatus } from "../../shared/enums/purchase-order-status.enum";

export const purchaseOrderItemSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive(),
  unitCost: z.number().positive(),
});

export const createPurchaseOrderSchema = z.object({
  poNumber: z.string().min(3),
  supplierId: z.string().min(1),
  status: z.nativeEnum(PurchaseOrderStatus).default(PurchaseOrderStatus.DRAFT),
  expectedDate: z.string().datetime().optional(),
  items: z.array(purchaseOrderItemSchema).min(1),
});

export type CreatePurchaseOrderDto = z.infer<typeof createPurchaseOrderSchema>;

export const updatePurchaseOrderSchema = z.object({
  poNumber: z.string().min(3).optional(),
  supplierId: z.string().min(1).optional(),
  status: z.nativeEnum(PurchaseOrderStatus).optional(),
  expectedDate: z.string().datetime().nullable().optional(),
});

export type UpdatePurchaseOrderDto = z.infer<typeof updatePurchaseOrderSchema>;

export const receivePurchaseOrderSchema = z.object({
  warehouseId: z.string().min(1),
});

export type ReceivePurchaseOrderDto = z.infer<typeof receivePurchaseOrderSchema>;
