import { Supplier } from "../../../modules/supplier/supplier.type";


type Raw = {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    createdAt: Date;
    updatedAt: Date;
}

export function supplierPersistenceMapper(supplier: Raw): Supplier {
    return {
        id: supplier.id,
        name: supplier.name,
        email: supplier.email,
        phone: supplier.phone,
        address: supplier.address,
        createdAt: supplier.createdAt,
        updatedAt: supplier.updatedAt,
    };
}