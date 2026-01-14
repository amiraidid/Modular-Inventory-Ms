import { InventoryOrderStatus } from "../../shared/enums/inventory-order-status.enum";

export interface InventoryOrder {
	id?: string;
	externalRef?: string | null;
	customerId: string;
	status: InventoryOrderStatus;

	customer?: object;
	reservations?: any[];

	createdAt?: Date;
	updatedAt?: Date;
}
