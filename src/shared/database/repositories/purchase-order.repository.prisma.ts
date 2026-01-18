import { prisma } from "../prisma";
import { IPurchaseOrderRepository } from "../../../modules/purchaseOrder/purchaseOrder.repository";
import { PurchaseOrder } from "../../../modules/purchaseOrder/purchaseOrder.type";
import { BadRequestError, NotFoundError } from "../../errors";
import { PurchaseOrderPersistenceMapper } from "../mappers/purchase-order.mapper";

export class PurchaseOrderRepositoryPrisma implements IPurchaseOrderRepository {
  async CreatePO(order: PurchaseOrder): Promise<PurchaseOrder> {
    const created = await prisma.purchaseOrder.create({
      data: {
        poNumber: order.poNumber,
        supplierId: order.supplierId,
        status: order.status as any,
        expectedDate: order.expectedDate ?? null,
        items: {
          create: (order.items ?? []).map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            unitCost: i.unitCost as any,
          })),
        },
      },
      include: {
        supplier: true,
        items: { include: { product: true } },
      },
    });

    if (!created) {
      throw new BadRequestError("Failed to create purchase order");
    }

    return PurchaseOrderPersistenceMapper(created as any);
  }

  async FindById(id: string): Promise<PurchaseOrder> {
    const found = await prisma.purchaseOrder.findUnique({
      where: { id },
      include: { supplier: true, items: { include: { product: true } } },
    });

    if (!found) {
      throw new NotFoundError(`Not Found any purchase order with this ${id}`);
    }

    return PurchaseOrderPersistenceMapper(found as any);
  }

  async FetchPO(page: number, limit: number): Promise<PurchaseOrder[]> {
    const take = Math.max(1, limit || 10);
    const skip = Math.max(0, (Math.max(1, page || 1) - 1) * take);

    const orders = await prisma.purchaseOrder.findMany({
      skip,
      take,
      orderBy: { createdAt: "desc" },
      include: { supplier: true, items: { include: { product: true } } },
    });

    if (!orders || orders.length <= 0) {
      throw new NotFoundError("Not Found any purchase orders");
    }

    return orders.map((o) => PurchaseOrderPersistenceMapper(o as any));
  }

  async UpdatePO(id: string, order: PurchaseOrder): Promise<PurchaseOrder> {
    const existing = await prisma.purchaseOrder.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundError(`Not Found any purchase order with this ${id}`);
    }

    const updated = await prisma.purchaseOrder.update({
      where: { id },
      data: {
        poNumber: order.poNumber ?? existing.poNumber,
        supplierId: order.supplierId ?? existing.supplierId,
        status: (order.status as any) ?? existing.status,
        expectedDate: order.expectedDate ?? existing.expectedDate,
      },
      include: { supplier: true, items: { include: { product: true } } },
    });

    return PurchaseOrderPersistenceMapper(updated as any);
  }

  async RemovePO(id: string): Promise<string> {
    const existing = await prisma.purchaseOrder.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundError(`Not Found any purchase order with this ${id}`);
    }

    await prisma.purchaseOrder.delete({ where: { id } });
    return id;
  }
}
