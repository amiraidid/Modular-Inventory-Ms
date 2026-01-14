import { inventoryItem } from "../../../modules/inventoryItem/inventoryItem.type";

type Raw = {
    id: string;
    productId: string;
    warehouseId: string;
    quantity: number;
    reservedQty: number;
    product?: any;
    warehouse?: any;
    stockMovements?: any[];
    stockReservations?: any[];
    createdAt: Date;
    updatedAt: Date;
}

export function InventoryItemMapper(raw: Raw): inventoryItem {
    return {
        id: raw.id,
        quantity: raw.quantity,
        reservedQty: raw.reservedQty,
        productId: raw.productId,
        warehouseId: raw.warehouseId,
        product: raw.product ?? undefined,
        warehouse: raw.warehouse ?? undefined,
        stockMovements: raw.stockMovements ?? [],
        stockReservations: raw.stockReservations ?? [],
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
    }
}