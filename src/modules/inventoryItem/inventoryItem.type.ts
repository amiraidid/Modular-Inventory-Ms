export interface inventoryItem {
    id?: string
    quantity: number
    reservedQty: number
    productId: string
    warehouseId: string

    product?: object;
    warehouse?: object;
    stockMovements?: any[];
    stockReservations?: any[];

    createdAt?: Date;
    updatedAt?: Date;
}