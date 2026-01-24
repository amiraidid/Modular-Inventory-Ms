import { prisma } from "../prisma";
import { IShipmentRepository } from "../../../modules/shipment/shipment.repository";
import { Shipment } from "../../../modules/shipment/shipment.type";
import { BadRequestError, NotFoundError } from "../../errors";
import { ShipmentPersistenceMapper } from "../mappers/shipment.mapper";

export class ShipmentRepositoryPrisma implements IShipmentRepository {
  async CreateShipment(shipment: Shipment): Promise<Shipment> {
    const created = await prisma.shipment.create({
      data: {
        inventoryOrderId: shipment.inventoryOrderId,
        carrier: shipment.carrier ?? null,
        trackingCode: shipment.trackingCode ?? null,
        status: (shipment.status as any) ?? undefined,
        shippedAt: shipment.shippedAt ?? null,
        items: {
          create: (shipment.items ?? []).map((i) => ({
            orderItemId: i.orderItemId,
            quantity: i.quantity,
          })),
        },
      },
      include: {
        inventoryOrder: true,
        items: { include: { orderItem: { include: { product: true } } } },
      },
    });

    if (!created) {
      throw new BadRequestError("Failed to create shipment");
    }

    return ShipmentPersistenceMapper(created as any);
  }

  async FindById(id: string): Promise<Shipment> {
    const found = await prisma.shipment.findUnique({
      where: { id },
      include: {
        inventoryOrder: true,
        items: { include: { orderItem: { include: { product: true } } } },
      },
    });

    if (!found) {
      throw new NotFoundError(`Not Found any shipment with this ${id}`);
    }

    return ShipmentPersistenceMapper(found as any);
  }

  async FetchShipments(page: number, limit: number): Promise<Shipment[]> {
    const take = Math.max(1, limit || 10);
    const skip = Math.max(0, (Math.max(1, page || 1) - 1) * take);

    const shipments = await prisma.shipment.findMany({
      skip,
      take,
      orderBy: { createdAt: "desc" },
      include: {
        inventoryOrder: true,
        items: { include: { orderItem: { include: { product: true } } } },
      },
    });

    if (!shipments || shipments.length <= 0) {
      throw new NotFoundError("Not Found any shipments");
    }

    return shipments.map((s) => ShipmentPersistenceMapper(s as any));
  }

  async UpdateShipment(id: string, shipment: Shipment): Promise<Shipment> {
    const existing = await prisma.shipment.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundError(`Not Found any shipment with this ${id}`);
    }

    const updated = await prisma.shipment.update({
      where: { id },
      data: {
        carrier: shipment.carrier ?? existing.carrier,
        trackingCode: shipment.trackingCode ?? existing.trackingCode,
        status: (shipment.status as any) ?? existing.status,
        shippedAt: shipment.shippedAt ?? existing.shippedAt,
      },
      include: {
        inventoryOrder: true,
        items: { include: { orderItem: { include: { product: true } } } },
      },
    });

    return ShipmentPersistenceMapper(updated as any);
  }

  async RemoveShipment(id: string): Promise<string> {
    const existing = await prisma.shipment.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundError(`Not Found any shipment with this ${id}`);
    }

    await prisma.shipment.delete({ where: { id } });
    return id;
  }
}
