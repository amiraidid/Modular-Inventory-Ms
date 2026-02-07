export interface OrderCreatedPayload {
  recipientUserId?: string | undefined;
}

export interface StockBelowThresholdPayload {
  productId: string;
  warehouseId: string;
  currentQty: number;
  threshold: number;
}