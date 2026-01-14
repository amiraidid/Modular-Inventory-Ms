import { StockMovements } from "../../../modules/stockMovement/stockMovement.type";
import { StockMovementType } from "../../enums/stock-movement.enum";

type Raw = {
    id: string;
    inventoryItemId: string;
    type: StockMovementType;
    quantity: number;
    reason: string | undefined;
    inventoryItem?: object;

    createdAt: Date;
}

export function StockMovementPersistenceMapper(raw: Raw): StockMovements {
    return {
        id: raw.id,
        type: raw.type,
        quantity: raw.quantity,
        reason: raw.reason,
        inventoryItemId: raw.inventoryItemId,
        inventoryItem: raw.inventoryItem ?? {},
        createdAt: raw.createdAt,
    }
}