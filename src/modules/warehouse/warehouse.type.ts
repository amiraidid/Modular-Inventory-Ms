export interface Warehouse {
    id?: string | undefined;
    code: string;
    name: string;
    location?: string | undefined;
    inventoryItems?: any[] | undefined;
    createdAt?: Date | undefined;
    updatedAt?: Date | undefined;
}