import { IInventoryOrderRepository } from "../../../modules/inventoryOrder/inventoryOrder.repository";
import { InventoryOrder } from "../../../modules/inventoryOrder/inventoryOrder.type";
import { InventoryOrderPersistenceMapper } from "../mappers/inventory-order.mapper";
import { BadRequestError, NotFoundError } from "../../errors";
import { prisma } from "../prisma";

export class InventoryOrderRepositoryPrisma implements IInventoryOrderRepository {
    async CreateOrder(order: InventoryOrder): Promise<InventoryOrder> {

        // const result = await prisma.$transaction(async (tx) => {
        //     const inventory = await tx.inventoryOrder.create({
        //         data: {
        //             externalRef: order.externalRef ?? null,
        //             customerId: order.customerId,
        //             status: (order.status as any) ?? undefined,
        //             orderItems: {
        //                 create: (order.orderItems ?? []).map((i) => ({
        //                     productId: i.productId,
        //                     quantity: i.quantity,
        //                     unitPrice: i.unitPrice,
        //                 })),
        //             }
        //         },
        //         include: { customer: true, reservations: true, orderItems: { include: { product: true } } }
        //     });

        //     if (!inventory) {
        //         throw new BadRequestError('Failed to create inventory order');
        //     }

        

        // });

        const created = await prisma.inventoryOrder.create({
            data: {
                externalRef: order.externalRef ?? null,
                customerId: order.customerId,
                status: (order.status as any) ?? undefined,
                orderItems: {
                    create: (order.orderItems ?? []).map((i) => ({
                        productId: i.productId,
                        quantity: i.quantity,
                        unitPrice: i.unitPrice,
                    })),
                }
            },
            include: { customer: true, reservations: true, orderItems: { include: { product: true } } }
        });

        if (!created) {
            throw new BadRequestError('Failed to create inventory order');
        }

        return InventoryOrderPersistenceMapper(created as any);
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
        const existing = await prisma.inventoryOrder.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundError(`Not Found any order with this ${id}`);
        }

        await prisma.inventoryOrder.delete({ where: { id } });
        return id;
    }

}