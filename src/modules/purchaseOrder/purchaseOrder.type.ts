import { PurchaseOrderStatus } from "../../shared/enums/purchase-order-status.enum";

export interface PurchaseOrderItem {
  id?: string;
  productId: string;
  quantity: number;
  unitCost: number; // Decimal mapped to number in DTO layer
  receivedQty?: number;
  product?: any;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PurchaseOrder {
  id?: string;
  poNumber: string;
  supplierId: string;
  status: PurchaseOrderStatus;
  expectedDate?: Date | null;

  supplier?: any;
  items?: PurchaseOrderItem[];

  createdAt?: Date;
  updatedAt?: Date;
}
