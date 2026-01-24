import { Shipment } from "./shipment.type";

export interface IShipmentRepository {
  CreateShipment(shipment: Shipment): Promise<Shipment>;
  FindById(id: string): Promise<Shipment>;
  FetchShipments(page: number, limit: number): Promise<Shipment[]>;
  UpdateShipment(id: string, shipment: Shipment): Promise<Shipment>;
  RemoveShipment(id: string): Promise<string>;
}
