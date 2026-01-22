import { InventoryOrder, InventoryOrderItem } from "../../../modules/inventoryOrder/inventoryOrder.type";
import { InventoryOrderStatus } from "../../enums/inventory-order-status.enum";


type Raw = {
    id: string;
    externalRef: string | null;
    customerId: string;
    status: InventoryOrderStatus;

    customer?: object;
    reservations?: any[];
    orderItems?: InventoryOrderItem[]

    createdAt: Date;
    updatedAt: Date;
}

export function InventoryOrderPersistenceMapper(raw: Raw): InventoryOrder {
    return {
        id: raw.id,
        externalRef: raw.externalRef,
        customerId: raw.customerId,
        status: raw.status,
        customer: raw.customer ?? {},
        reservations: raw.reservations ?? [],
        orderItems: raw.orderItems?.map(order => order) ?? [],
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt
    }
}