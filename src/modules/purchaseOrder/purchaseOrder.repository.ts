import { PurchaseOrder } from "./purchaseOrder.type";

export interface IPurchaseOrderRepository {
  CreatePO(order: PurchaseOrder): Promise<PurchaseOrder>;
  FindById(id: string): Promise<PurchaseOrder>;
  FetchPO(page: number, limit: number): Promise<PurchaseOrder[]>;
  UpdatePO(id: string, order: PurchaseOrder): Promise<PurchaseOrder>;
  ReceivePO(purchaseOrderId: string, params: { warehouseId: string}): Promise<PurchaseOrder>;
  RemovePO(id: string): Promise<string>;
}
