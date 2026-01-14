export interface Customer {
    id?: string;
    name: string;
    email: string;
    phone: string;
    isActive: boolean;

    reservations?: any[];
    inventoryOrders?: any[];

    createdAt?: Date;
    updatedAt?: Date;
}