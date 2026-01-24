import { InventoryOrderStatus } from "../../shared/enums/inventory-order-status.enum";

export interface InventoryOrderItem {
	id?: string;
	productId: string;
	warehouseId: string;
	product?: any[];
	inventoryOrder?: any[];
	shipmentItems?: any[];
	quantity: number;
	unitPrice: number;
	createdAt?: Date;
	updatedAt?: Date;
}


export interface InventoryOrder {
	id?: string;
	externalRef?: string | null;
	customerId: string;
	status: InventoryOrderStatus;
	orderItems?: InventoryOrderItem[]
	customer?: object;
	reservations?: any[];

	createdAt?: Date;
	updatedAt?: Date;
}
