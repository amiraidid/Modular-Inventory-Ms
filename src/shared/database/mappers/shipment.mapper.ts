import { Shipment, ShipmentItem } from "../../../modules/shipment/shipment.type";
import { ShipmentStatus } from "../../enums/shipment-status.enum";

type RawItem = {
  id: string;
  shipmentId: string;
  orderItemId: string;
  quantity: number;
  orderItem?: any;
  createdAt: Date;
  updatedAt: Date;
};

type Raw = {
  id: string;
  inventoryOrderId: string;
  carrier: string | null;
  trackingCode: string | null;
  status: ShipmentStatus;
  shippedAt: Date | null;
  inventoryOrder?: any;
  items?: RawItem[];
  createdAt: Date;
  updatedAt: Date;
};

export function ShipmentPersistenceMapper(raw: Raw): Shipment {
  return {
    id: raw.id,
    inventoryOrderId: raw.inventoryOrderId,
    carrier: raw.carrier,
    trackingCode: raw.trackingCode,
    status: raw.status,
    shippedAt: raw.shippedAt,
    inventoryOrder: raw.inventoryOrder ?? undefined,
    items: (raw.items ?? []).map((i) => ShipmentItemMapper(i)),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}

export function ShipmentItemMapper(raw: RawItem): ShipmentItem {
  return {
    id: raw.id,
    shipmentId: raw.shipmentId,
    orderItemId: raw.orderItemId,
    orderItem: raw.orderItem ?? undefined,
    quantity: raw.quantity,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}
