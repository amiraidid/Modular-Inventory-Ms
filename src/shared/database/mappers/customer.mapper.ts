import { Customer } from "../../../modules/customers/customers.types";

type Raw = {
    id: string;
    name: string;
    email: string;
    phone: string;
    isActive: boolean;

    reservations?: any[];
    inventoryOrders?: any[];

    createdAt: Date;
    updatedAt: Date;
}

export function CustomerMapperPersistence(raw: Raw): Customer {
    return {
        id: raw.id,
        name: raw.name,
        email: raw.email,
        phone: raw.phone,
        isActive: raw.isActive,
        reservations: raw.reservations ?? [],
        inventoryOrders: raw.inventoryOrders ?? [],
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
    }
}