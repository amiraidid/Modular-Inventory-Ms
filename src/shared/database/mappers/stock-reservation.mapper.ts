import { StockReservation } from "../../../modules/stockReservation/stockReservation.type";

type Raw = {
    id: string;
	inventoryItemId: string;
	orderId: string;
	customerId: string;
	quantity: number;
	expiresAt: Date;

	inventoryItem?: object;
	order?: object;
	customer?: object;

	createdAt: Date;
	updatedAt: Date;
}

export function StockReservationPersistenceMapper(raw: Raw): StockReservation {
    return {
        id: raw.id,
        customerId: raw.customerId,
        customer: raw.customer ?? {},
        quantity: raw.quantity,
        expiresAt: raw.expiresAt,
        orderId: raw.orderId,
        order: raw.order ?? {},
        inventoryItemId: raw.inventoryItemId,
        inventoryItem: raw.inventoryItem ?? {},
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
    }
}