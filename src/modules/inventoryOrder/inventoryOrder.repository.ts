import { InventoryOrder } from "./inventoryOrder.type";

export interface IInventoryOrderRepository {
	CreateOrder(order: InventoryOrder, warehouseId: string): Promise<InventoryOrder>;
	FindById(id: string): Promise<InventoryOrder>;
	FetchOrders(page: number, limit: number): Promise<InventoryOrder[]>;
	UpdateOrder(id: string, order: InventoryOrder): Promise<InventoryOrder>;
	RemoveOrder(id: string): Promise<string>;
}
