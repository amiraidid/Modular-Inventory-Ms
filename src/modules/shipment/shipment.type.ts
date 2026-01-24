import { ShipmentStatus } from "../../shared/enums/shipment-status.enum";

export interface ShipmentItem {
  id?: string;
  shipmentId: string;
  orderItemId: string;
  orderItem?: any;
  quantity: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Shipment {
  id?: string;
  inventoryOrderId: string;
  carrier?: string | null;
  trackingCode?: string | null;
  status: ShipmentStatus;
  shippedAt?: Date | null;
  inventoryOrder?: any;
  items?: ShipmentItem[];
  createdAt?: Date;
  updatedAt?: Date;
}
