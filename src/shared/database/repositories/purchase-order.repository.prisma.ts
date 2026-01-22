import { prisma } from "../prisma";
import { IPurchaseOrderRepository } from "../../../modules/purchaseOrder/purchaseOrder.repository";
import { PurchaseOrder } from "../../../modules/purchaseOrder/purchaseOrder.type";
import { BadRequestError, ConflictError, NotFoundError } from "../../errors";
import { PurchaseOrderPersistenceMapper } from "../mappers/purchase-order.mapper";
import { StockMovementType } from "../../enums/stock-movement.enum";
import { PurchaseOrderStatus } from "@prisma/client";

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

  async ReceivePO(purchaseOrderId: string, params: { warehouseId: string}): Promise<PurchaseOrder> {
    const { warehouseId } = params;

    const updated = await prisma.$transaction(async (tx) => {
      const po = await tx.purchaseOrder.findUnique({
        where: { id: purchaseOrderId },
        include: { items: true }
      });

      if (!po) {
        throw new NotFoundError(`Not Found any Purchase Order With this ID: ${purchaseOrderId}`)
      }

      if (po.status === PurchaseOrderStatus.CANCELLED) {
        throw new ConflictError(`The Purchasing Order has been Cancelled, please make a new order.`);
      }

      // increment inventoryItem quantity, and make the stockMovement->IN
      const items = po.items ?? [];
      for (const item of items) {

        if (item.quantity <= 0) {
          throw new BadRequestError(`Invalid receive quantity for product ${item.productId}`);
        }

        const remaining = item.quantity - (item.receivedQty ?? 0);
        if (item.quantity > remaining) {
          throw new BadRequestError(`Receiving ${item.quantity} exceeds remaining ${remaining} for product ${item.productId}`);
        }

        // Upsert inventory item and increment quantity
        const inventory = await tx.inventoryItem.upsert({
          where: { productId_warehouseId: { productId: item.productId, warehouseId } },
          update: { quantity: { increment: item.quantity } },
          create: {
            productId: item.productId,
            warehouseId,
            quantity: item.quantity,
            reservedQty: 0,
          },
        });

        // Create stock movement IN
        await tx.stockMovement.create({
          data: {
            inventoryItemId: inventory.id,
            type: StockMovementType.IN,
            quantity: item.quantity,
            reason: `PO Receipt ${po.poNumber}`,
          }
        });

        // Update receivedQty on PO item
        await tx.purchaseOrderItem.update({
          where: { id: item.id },
          data: { receivedQty: (item.receivedQty ?? 0) + item.quantity },
        });

      }

      // Recompute status: if all fully received -> RECEIVED, else if was DRAFT -> ISSUED
      const refreshed = await tx.purchaseOrder.findUnique({
        where: { id: purchaseOrderId },
        include: { supplier: true, items: { include: { product: true } } },
      });
      if (!refreshed) {
        throw new NotFoundError(`PO disappeared during transaction`);
      }

      const allReceived = (refreshed.items ?? []).every((i) => (i.receivedQty ?? 0) >= i.quantity);
      let newStatus = refreshed.status;
      if (allReceived) {
        newStatus = "RECEIVED" as any;
      } else if (refreshed.status === ("DRAFT" as any)) {
        newStatus = "ISSUED" as any;
      }

      if (newStatus !== refreshed.status) {
        const statusUpdated = await tx.purchaseOrder.update({
          where: { id: purchaseOrderId },
          data: { status: newStatus },
          include: { supplier: true, items: { include: { product: true } } },
        });
        return statusUpdated;
      }

      return refreshed;

    })
    return PurchaseOrderPersistenceMapper(updated as any)
  }

  // we have to create a cron jobs to detect and delete the cancelled purchase-orders

}

/* 
async ReceivePO(params: {
  purchaseOrderId: string;
  warehouseId: string;
  items: Array<{ productId: string; quantity: number }>;
}): Promise<PurchaseOrder> {
  const { purchaseOrderId, warehouseId, items } = params;

  const updated = await prisma.$transaction(async (tx) => {
    const po = await tx.purchaseOrder.findUnique({
      where: { id: purchaseOrderId },
      include: { items: true },
    });
    if (!po) {
      throw new NotFoundError(`Not Found any purchase order with this ${purchaseOrderId}`);
    }

    // Build a quick lookup for PO items by productId
    const poItemByProduct: Record<string, typeof po.items[number]> = {};
    for (const it of po.items) {
      poItemByProduct[it.productId] = it;
    }

    for (const line of items) {
      const target = poItemByProduct[line.productId];
      if (!target) {
        throw new BadRequestError(`Product ${line.productId} is not on this PO`);
      }
      if (line.quantity <= 0) {
        throw new BadRequestError(`Invalid receive quantity for product ${line.productId}`);
      }
      const remaining = target.quantity - (target.receivedQty ?? 0);
      if (line.quantity > remaining) {
        throw new BadRequestError(`Receiving ${line.quantity} exceeds remaining ${remaining} for product ${line.productId}`);
      }

      // Upsert inventory item and increment quantity
      const inventory = await tx.inventoryItem.upsert({
        where: { productId_warehouseId: { productId: line.productId, warehouseId } },
        update: { quantity: { increment: line.quantity } },
        create: {
          productId: line.productId,
          warehouseId,
          quantity: line.quantity,
          reservedQty: 0,
        },
      });

      // Create stock movement IN
      await tx.stockMovement.create({
        data: {
          inventoryItemId: inventory.id,
          type: StockMovementType.IN,
          quantity: line.quantity,
          reason: `PO Receipt ${po.poNumber}`,
        },
      });

      // Update receivedQty on PO item
      await tx.purchaseOrderItem.update({
        where: { id: target.id },
        data: { receivedQty: (target.receivedQty ?? 0) + line.quantity },
      });
    }

    // Recompute status: if all fully received -> RECEIVED, else if was DRAFT -> ISSUED
    const refreshed = await tx.purchaseOrder.findUnique({
      where: { id: purchaseOrderId },
      include: { supplier: true, items: { include: { product: true } } },
    });
    if (!refreshed) {
      throw new NotFoundError(`PO disappeared during transaction`);
    }

    const allReceived = (refreshed.items ?? []).every((i) => (i.receivedQty ?? 0) >= i.quantity);
    let newStatus = refreshed.status;
    if (allReceived) {
      newStatus = "RECEIVED" as any;
    } else if (refreshed.status === ("DRAFT" as any)) {
      newStatus = "ISSUED" as any;
    }

    if (newStatus !== refreshed.status) {
      const statusUpdated = await tx.purchaseOrder.update({
        where: { id: purchaseOrderId },
        data: { status: newStatus },
        include: { supplier: true, items: { include: { product: true } } },
      });
      return statusUpdated;
    }

    return refreshed;
  });

  return PurchaseOrderPersistenceMapper(updated as any);
}

*/
