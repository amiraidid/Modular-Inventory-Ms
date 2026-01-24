import { BadRequestError, NotFoundError } from "../../shared/errors";
import { IShipmentRepository } from "./shipment.repository";
import { createShipmentDto, shipmentSchema, updateShipmentDto, updateShipmentSchema } from "./shipment.validation";
import { Shipment, ShipmentItem } from "./shipment.type";
import { IInventoryOrderRepository } from "../inventoryOrder/inventoryOrder.repository";
import { ShipmentStatus } from "../../shared/enums/shipment-status.enum";

export class ShipmentService {
  constructor(
    private readonly shipmentRepo: IShipmentRepository,
    private readonly orderRepo: IInventoryOrderRepository,
  ) {}

  async create(dto: createShipmentDto): Promise<Shipment> {
    const parsed = shipmentSchema.safeParse(dto);
    if (!parsed.success) {
      throw new BadRequestError("Invalid payload for creating a shipment");
    }

    const order = await this.orderRepo.FindById(parsed.data.inventoryOrderId);
    if (!order) {
      throw new NotFoundError(`Not Found any order with this ID: ${parsed.data.inventoryOrderId}`);
    }

    const items: ShipmentItem[] = parsed.data.items.map((i) => ({
      orderItemId: i.orderItemId,
      quantity: i.quantity,
      shipmentId: "", // placeholder; will be set by DB
    }));

    const toCreate: Shipment = {
      inventoryOrderId: parsed.data.inventoryOrderId,
      carrier: parsed.data.carrier ?? null,
      trackingCode: parsed.data.trackingCode ?? null,
      status: (parsed.data.status as ShipmentStatus) ?? ShipmentStatus.PENDING,
      shippedAt: parsed.data.shippedAt ?? null,
      items,
    };

    const created = await this.shipmentRepo.CreateShipment(toCreate);
    if (!created) {
      throw new BadRequestError("Failed to create shipment");
    }
    return created;
  }

  async findById(id: string): Promise<Shipment> {
    const found = await this.shipmentRepo.FindById(id);
    if (!found) {
      throw new NotFoundError(`Not Found any shipment with this ID: ${id}`);
    }
    return found;
  }

  async fetchMany(page: number, limit: number): Promise<Shipment[]> {
    const shipments = await this.shipmentRepo.FetchShipments(page, limit);
    if (!shipments || shipments.length === 0) {
      throw new NotFoundError("Not Found any shipments");
    }
    return shipments;
  }

  async update(id: string, dto: updateShipmentDto): Promise<Shipment> {
    const parsed = updateShipmentSchema.safeParse(dto);
    if (!parsed.success) {
      throw new BadRequestError("Invalid payload for updating a shipment");
    }

    const existing = await this.shipmentRepo.FindById(id);
    if (!existing) {
      throw new NotFoundError(`Not Found any shipment with this ID: ${id}`);
    }

    const updated: Shipment = {
      id: existing.id,
      inventoryOrderId: existing.inventoryOrderId,
      carrier: parsed.data.carrier ?? existing.carrier ?? null,
      trackingCode: parsed.data.trackingCode ?? existing.trackingCode ?? null,
      status: (parsed.data.status as ShipmentStatus) ?? existing.status,
      shippedAt: parsed.data.shippedAt ?? existing.shippedAt ?? null,
    } as Shipment;

    return await this.shipmentRepo.UpdateShipment(id, updated);
  }

  async remove(id: string): Promise<string> {
    const removed = await this.shipmentRepo.RemoveShipment(id);
    if (!removed) {
      throw new NotFoundError(`Not Found any shipment with this ID: ${id}`);
    }
    return `Successfully removed shipment with ID: ${id}`;
  }
}
