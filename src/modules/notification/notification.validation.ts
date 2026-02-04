import z, { date, string } from "zod";

export const notificationSchema = z.object({
    type: z.enum(['STOCK_LOW', 'INVENTORY_ORDER_STATUS_UPDATED', 'RESERVATION_EXPIRING', 'PAYMENT_RECEIVED', 'SHIPMENT_STATUS_UPDATED', 'GENERAL']),
    severity: z.enum(['INFO', 'WARNING', 'CRITICAL']),
    channel: z.enum(['IN_APP', 'EMAIL', 'SMS', 'PUSH']),
    status: z.enum(['QUEUED', 'SENT', 'FAILED', 'READ']),
      
    title: string().min(3),
    message: string().min(4),
    recipientUserId: string().optional(),
    sentAt: date().optional(),
});

export type CreateNotificationDto = z.infer<typeof notificationSchema>;

export const updateNotificationSchema = z.object({
    type: z.enum(['STOCK_LOW', 'INVENTORY_ORDER_STATUS_UPDATED', 'RESERVATION_EXPIRING', 'PAYMENT_RECEIVED', 'SHIPMENT_STATUS_UPDATED', 'GENERAL']).optional(),
    severity: z.enum(['INFO', 'WARNING', 'CRITICAL']).optional(),
    channel: z.enum(['IN_APP', 'EMAIL', 'SMS', 'PUSH']).optional(),
    status: z.enum(['QUEUED', 'SENT', 'FAILED', 'READ']).optional(),
      
    title: string().min(3).optional(),
    message: string().min(4).optional(),
    recipientUserId: string().optional(),
    sentAt: date().optional().optional(),
});

export type UpdateNotificationDto = z.infer<typeof updateNotificationSchema>;