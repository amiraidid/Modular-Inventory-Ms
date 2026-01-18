import { PurchaseOrder, PurchaseOrderItem } from "../../../modules/purchaseOrder/purchaseOrder.type";
import { PurchaseOrderStatus } from "../../enums/purchase-order-status.enum";

type RawItem = {
  id: string;
  productId: string;
  quantity: number;
  unitCost: any;
  receivedQty: number;
  product?: any;
  createdAt: Date;
  updatedAt: Date;
};

type RawOrder = {
  id: string;
  poNumber: string;
  supplierId: string;
  status: PurchaseOrderStatus;
  expectedDate: Date | null;
  supplier?: any;
  items?: RawItem[];
  createdAt: Date;
  updatedAt: Date;
};

export function PurchaseOrderItemPersistenceMapper(raw: RawItem): PurchaseOrderItem {
  return {
    id: raw.id,
    productId: raw.productId,
    quantity: raw.quantity,
    unitCost: Number(raw.unitCost),
    receivedQty: raw.receivedQty,
    product: raw.product ?? undefined,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

export function PurchaseOrderPersistenceMapper(raw: RawOrder): PurchaseOrder {
  return {
    id: raw.id,
    poNumber: raw.poNumber,
    supplierId: raw.supplierId,
    status: raw.status,
    expectedDate: raw.expectedDate,
    supplier: raw.supplier ?? undefined,
    items: (raw.items ?? []).map(PurchaseOrderItemPersistenceMapper),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}
