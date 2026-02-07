import { IInventoryOrderRepository } from "../../../modules/inventoryOrder/inventoryOrder.repository";
import { InventoryOrder } from "../../../modules/inventoryOrder/inventoryOrder.type";
import { InventoryOrderPersistenceMapper } from "../mappers/inventory-order.mapper";
import { BadRequestError, ConflictError, NotFoundError } from "../../errors";
import { prisma } from "../prisma";
import { PaymentMethod } from "../../enums/payment-method.enum";
import { PaymentStatus } from "../../enums/payment-status.enum";
import { ShipmentStatus } from "../../enums/shipment-status.enum";
import { StockMovementType } from "../../enums/stock-movement.enum";

export class InventoryOrderRepositoryPrisma implements IInventoryOrderRepository {
    async CreateOrder(order: InventoryOrder): Promise<InventoryOrder> {

        const result = await prisma.$transaction(async (tx) => {
            const inventory = await tx.inventoryOrder.create({
                data: {
                    externalRef: order.externalRef ?? null,
                    customerId: order.customerId,
                    status: (order.status as any) ?? undefined,
                    orderItems: {
                        create: (order.orderItems ?? []).map((i) => ({
                            productId: i.productId,
                            quantity: i.quantity,
                            unitPrice: i.unitPrice,
                            warehouseId: i.warehouseId,
                        })),
                    }
                },
                include: { customer: true, reservations: true, orderItems: true }
            });

            if (!inventory) {
                throw new BadRequestError('Failed to create inventory order');
            }

            // substract the order quantity from inventoryItem quantity
            const orders = inventory.orderItems ?? [];
            for (const od of orders) {

                const item = await tx.inventoryItem.findUnique({
                    where: { productId_warehouseId: { productId: od.productId, warehouseId: od.warehouseId } },
                });

                if (!item) throw new NotFoundError('Not Found this Inventory Item')

                if (item.quantity < od.quantity) {
                    throw new ConflictError(
                        `The quantity of this Product with ID: ${item.productId} and in this warehouse: ${od.warehouseId} is less then what you ordering`);
                }

                await tx.inventoryItem.update({
                    where: { productId_warehouseId: { productId: od.productId, warehouseId: od.warehouseId } },
                    data: { quantity: { decrement: od.quantity }, reservedQty: { increment: od.quantity } }
                });

                // create a reservation record tied to this order and inventory item
                await tx.stockReservation.create({
                    data: {
                        inventoryItemId: item.id,
                        orderId: inventory.id,
                        customerId: inventory.customerId,
                        quantity: od.quantity,
                        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
                    }
                });

                // stockMovement --> OUT
                await tx.stockMovement.create({
                    data: {
                        inventoryItemId: item.id,
                        quantity: od.quantity,
                        type: StockMovementType.OUT,
                        reason: `Inventory-${item.id}`,
                    }
                })
                
                // now let us sure the payment process
                const py = await tx.payment.create({
                    data: {
                        inventoryOrderId: inventory.id,
                        amount: Number(od.quantity) * Number(od.unitPrice),
                        method: PaymentMethod.CASH,
                        status: PaymentStatus.PENDING,
                    }
                });

                const pyId: string = py.id;
                if (py) {
                    await tx.payment.update({
                        where: { id: pyId },
                        data: {
                            status: PaymentStatus.COMPLETED
                        }
                    });
                } else {
                    await tx.payment.update({
                        where: { id: pyId },
                        data: {
                            status: PaymentStatus.FAILED
                        }
                    });

                }

                // create shipment
                const existingShipment = await tx.shipment.findFirst({
                    where: { inventoryOrderId: inventory.id }
                });
                if (existingShipment) {
                    await tx.shipment.update({
                        where: { id: existingShipment.id },
                        data: {
                            status: ShipmentStatus.PENDING,
                            shippedAt: new Date()
                        }
                    });
                } else {
                    const shipment = await tx.shipment.create({
                        data: {
                            status: ShipmentStatus.PENDING,
                            inventoryOrderId: inventory.id,
                            shippedAt: new Date()
                        }
                    });

                    await tx.shipmentItem.create({
                        data: {
                            orderItemId: od.id,
                            shipmentId: shipment.id,
                            quantity: od.quantity,
                        }
                    })
                }
            }

            return inventory;

        });

        return InventoryOrderPersistenceMapper(result as any)
    }
    async FindById(id: string): Promise<InventoryOrder> {
        const order = await prisma.inventoryOrder.findUnique({
            where: { id },
            include: { orderItems: { include: { product: true } }, customer: true, reservations: true }
        });

        if (!order) {
            throw new NotFoundError(`Not Found any order with this ${id}`);
        }

        return InventoryOrderPersistenceMapper(order as any);
    }
    async FetchOrders(page: number, limit: number): Promise<InventoryOrder[]> {
        const take = Math.max(1, limit);
        const skip = Math.max(0, (Math.max(1, page) - 1) * take);

        const orders = await prisma.inventoryOrder.findMany({
            skip,
            take,
            include: { orderItems: { include: { product: true } }, customer: true, reservations: true }
        });

        if (!orders || orders.length <= 0) {
            throw new NotFoundError('Not Found any inventory orders');
        }

        return orders.map(o => InventoryOrderPersistenceMapper(o as any));
    }
    async UpdateOrder(id: string, order: InventoryOrder): Promise<InventoryOrder> {
        const existing = await prisma.inventoryOrder.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundError(`Not Found any order with this ${id}`);
        }

        const updated = await prisma.inventoryOrder.update({
            where: { id },
            data: {
                externalRef: order.externalRef ?? null,
                customerId: order.customerId,
                status: order.status as any,
            },
            include: { orderItems: { include: { product: true } }, customer: true, reservations: true }
        });

        return InventoryOrderPersistenceMapper(updated as any);
    }
    async RemoveOrder(id: string): Promise<string> {

        await prisma.$transaction(async (tx) => {
            const existing = await tx.inventoryOrder.findUnique({
                where: { id },
                include: { shipments: true, payments: true, orderItems: true }
            });
            if (!existing) {
                throw new NotFoundError(`Not Found any order with this ${id}`);
            }

            const orders = existing.orderItems ?? [];

            for (const order of orders) {
                await tx.inventoryItem.update({
                    where: { productId_warehouseId: { productId: order.productId, warehouseId: order.warehouseId } },
                    data: {
                        quantity: { increment: order.quantity }, reservedQty: { decrement: order.quantity }
                    }
                });
            }

            await tx.payment.deleteMany({ where: { inventoryOrderId: id } });
            await tx.shipment.deleteMany({ where: { inventoryOrderId: id } });
            await tx.inventoryOrder.delete({ where: { id } });
        });

        return id;
    }

}