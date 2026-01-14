import { IInventoryItemRepository } from "../../../modules/inventoryItem/inventoryItem.repository";
import { inventoryItem } from "../../../modules/inventoryItem/inventoryItem.type";
import { BadRequestError, NotFoundError } from "../../errors";
import { InventoryItemMapper } from "../mappers/inventory-item.mapper";
import { prisma } from "../prisma";

export class InventoryItemRepositoryPrisma implements IInventoryItemRepository {
    async CreateInventoryItem(item: inventoryItem): Promise<inventoryItem> {
        const created = await prisma.inventoryItem.create({
            data: {
                productId: item.productId,
                warehouseId: item.warehouseId,
                quantity: item.quantity,
                reservedQty: item.reservedQty,
            },
            include: { product: true, warehouse: true, stockMovements: true, stockReservations: true }
        });

        if (!created) {
            throw new BadRequestError('Failed to create inventory item');
        }

        return InventoryItemMapper(created);
    }

    async FindById(id: string): Promise<inventoryItem> {
        const item = await prisma.inventoryItem.findUnique({
            where: { id },
            include: { product: true, warehouse: true, stockMovements: true, stockReservations: true }
        });

        if (!item) {
            throw new NotFoundError(`Not Found any inventory item with this ${id}`);
        }

        return InventoryItemMapper(item);
    }

    async FetchInventories(page: number, limit: number): Promise<inventoryItem[]> {
        const take = Math.max(1, limit);
        const skip = Math.max(0, (Math.max(1, page) - 1) * take);

        const items = await prisma.inventoryItem.findMany({
            skip,
            take,
            include: { product: true, warehouse: true, stockMovements: true, stockReservations: true }
        });

        if (!items || items.length <= 0) {
            throw new NotFoundError('Not Found any inventory items');
        }

        return items.map(i => InventoryItemMapper(i));
    }

    async UpdateInventory(id: string, item: inventoryItem): Promise<inventoryItem> {
        const existing = await prisma.inventoryItem.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundError(`Not Found any inventory item with this ${id}`);
        }

        const updated = await prisma.inventoryItem.update({
            where: { id },
            data: {
                quantity: item.quantity,
                reservedQty: item.reservedQty,
                productId: item.productId,
                warehouseId: item.warehouseId,
            },
            include: { product: true, warehouse: true, stockMovements: true, stockReservations: true }
        });

        return InventoryItemMapper(updated);
    }

    async RemoveInventory(id: string): Promise<string> {
        const existing = await prisma.inventoryItem.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundError(`Not Found any inventory item with this ${id}`);
        }

        await prisma.inventoryItem.delete({ where: { id } });
        return id;
    }
    
}