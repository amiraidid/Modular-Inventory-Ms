export interface StockReservation {
	id?: string;
	inventoryItemId: string;
	orderId: string;
	customerId: string;
	quantity: number;
	expiresAt: Date;

	inventoryItem?: object;
	order?: object;
	customer?: object;

	createdAt?: Date;
	updatedAt?: Date;
}
