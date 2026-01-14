import { StockMovementType } from "../../shared/enums/stock-movement.enum";

export interface StockMovements {
    id?: string;
    inventoryItemId: string;
    type: StockMovementType;
    quantity: number;
    reason: string | undefined;
    inventoryItem?: object;

    createdAt: Date;
} 