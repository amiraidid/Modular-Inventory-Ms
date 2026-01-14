import { IStockMovementRepository } from "../../../modules/stockMovement/stockMovement.repository";
import { StockMovements } from "../../../modules/stockMovement/stockMovement.type";
import { StockMovementPersistenceMapper } from "../mappers/stock-movement.mapper";
import { BadRequestError, NotFoundError } from "../../errors";
import { prisma } from "../prisma";
import { StockMovementType } from "../../enums/stock-movement.enum";

export class StockMovementsRepositoryPrisma implements IStockMovementRepository {
    async CreateStock(stock: StockMovements): Promise<StockMovements> {
        const created = await prisma.stockMovement.create({
            data: {
                inventoryItemId: stock.inventoryItemId,
                type: stock.type as StockMovementType,
                quantity: stock.quantity,
                reason: stock.reason ?? '',
            },
            include: { inventoryItem: true }
        });

        if (!created) {
            throw new BadRequestError('Failed to create stock movement');
        }

        return StockMovementPersistenceMapper(created as any);
    }

    async FindById(id: string): Promise<StockMovements> {
        const stock = await prisma.stockMovement.findUnique({
            where: { id },
            include: { inventoryItem: true }
        });

        if (!stock) {
            throw new NotFoundError(`Not Found any stock movement with this ${id}`);
        }

        return StockMovementPersistenceMapper(stock as any);
    }

    async FetchStockMovement(page: number, limit: number): Promise<StockMovements[]> {
        const take = Math.max(1, limit);
        const skip = Math.max(0, (Math.max(1, page) - 1) * take);

        const stocks = await prisma.stockMovement.findMany({
            skip,
            take,
            include: { inventoryItem: true }
        });

        if (!stocks || stocks.length <= 0) {
            throw new NotFoundError('Not Found any stock movements');
        }

        return stocks.map(s => StockMovementPersistenceMapper(s as any));
    }

    async UpdateStock(id: string, stock: StockMovements): Promise<StockMovements> {
        const existing = await prisma.stockMovement.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundError(`Not Found any stock movement with this ${id}`);
        }

        const updated = await prisma.stockMovement.update({
            where: { id },
            data: {
                inventoryItemId: stock.inventoryItemId,
                type: stock.type as StockMovementType,
                quantity: stock.quantity,
                reason: (stock as any).reason ?? null,
            },
            include: { inventoryItem: true }
        });

        return StockMovementPersistenceMapper(updated as any);
    }

    async RemoveStock(id: string): Promise<{ stock: StockMovements, message: string }> {
        const existing = await prisma.stockMovement.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundError(`Not Found any stock movement with this ${id}`);
        }

        const deleted = await prisma.stockMovement.delete({ where: { id }, include: { inventoryItem: true } });
        return { stock: StockMovementPersistenceMapper(deleted as any), message: 'Stock movement removed' };
    }
    
}