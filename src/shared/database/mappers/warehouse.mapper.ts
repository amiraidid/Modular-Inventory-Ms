import { Warehouse } from "../../../modules/warehouse/warehouse.type";

export type Raw = {
    id: string;
    code: string;
    name: string;
    location?: string;
    inventoryItems: any[];
    createdAt: Date;
    updatedAt: Date;
}

export const WarehousePersistenceMapper = (raw: Raw): Warehouse => {
    return {
        id: raw.id,
        code: raw.code,
        name: raw.name,
        location: raw.location,
        inventoryItems: raw.inventoryItems,
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
    }
}