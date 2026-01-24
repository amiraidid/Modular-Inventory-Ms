import z from "zod";

export const paymentSchema = z.object({
  inventoryOrderId: z.string().min(1),
  amount: z.number().positive(),
  currency: z.string().min(1).optional(),
  provider: z.string().min(1).optional(),
  reference: z.string().min(1).optional(),
  method: z.enum(["CREDIT_CARD", "BANK_TRANSFER", "CASH", "CHECK", "OTHER"]),
  status: z.enum(["PENDING", "COMPLETED", "FAILED", "REFUNDED"]).optional(),
});

export type createPaymentDto = z.infer<typeof paymentSchema>;

export const updatePaymentSchema = z.object({
  amount: z.number().positive().optional(),
  currency: z.string().min(1).optional(),
  provider: z.string().min(1).optional(),
  reference: z.string().min(1).optional(),
  method: z.enum(["CREDIT_CARD", "BANK_TRANSFER", "CASH", "CHECK", "OTHER"]).optional(),
  status: z.enum(["PENDING", "COMPLETED", "FAILED", "REFUNDED"]).optional(),
});

export type updatePaymentDto = z.infer<typeof updatePaymentSchema>;
