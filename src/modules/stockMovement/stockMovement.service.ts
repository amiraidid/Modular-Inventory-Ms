import { IStockMovementRepository } from "./stockMovement.repository";
import { StockMovements } from "./stockMovement.type";
import { createStockMovementDto, updateStockMovementDto } from "./stockMovement.validation";
import { BadRequestError, NotFoundError } from "../../shared/errors";
import { StockMovementType } from "../../shared/enums/stock-movement.enum";
import { IInventoryItemRepository } from "../inventoryItem/inventoryItem.repository";

export class StockMovementsService {
    constructor(
        private readonly stockRepo: IStockMovementRepository,
        private readonly inventoryRepo: IInventoryItemRepository,
    ) { }

    async create(dto: createStockMovementDto): Promise<StockMovements> {

        const inventory = await this.inventoryRepo.FindById(dto.inventoryItemId);
        if (!inventory) {
            throw new NotFoundError(`Not Found any Inventory Item with this ID: ${dto.inventoryItemId}`);
        }

        if (!inventory.id) {
            throw new BadRequestError(`Inventory record is missing an id for ID: ${dto.inventoryItemId}`);
        }

        const createStock: StockMovements = {
            type: dto.type as StockMovementType,
            reason: dto.reason,
            quantity: dto.quantity,
            inventoryItemId: inventory.id,
            inventoryItem: inventory,
            createdAt: new Date(),
        }


        const stock = await this.stockRepo.CreateStock(createStock);
        if (!stock) {
            throw new BadRequestError('Failed to create stock movement');
        }

        const updat = await this.inventoryRepo.UpdateInventory(inventory.id, { ...inventory, reservedQty: Number(inventory.reservedQty - stock.quantity) });
        if (!updat) {
            throw new BadRequestError(`Failed to update the reservedQty in ${inventory.id}`)
        }

        return stock;
    }

    async findById(id: string): Promise<StockMovements> {
        const stock = await this.stockRepo.FindById(id);
        if (!stock) {
            throw new NotFoundError(`Not Found any stock movement with this ID: ${id}`);
        }

        return stock;
    }

    async fetchMany(page: number, limit: number): Promise<StockMovements[]> {
        const stocks = await this.stockRepo.FetchStockMovement(page, limit);
        if (!stocks || stocks.length === 0) {
            throw new NotFoundError('Not Found any stock movements');
        }

        return stocks;
    }

    async update(id: string, dto: updateStockMovementDto): Promise<StockMovements> {
        const stock = await this.stockRepo.FindById(id);
        if (!stock) {
            throw new NotFoundError(`Not Found any stock movement with this ID: ${id}`);
        }

        const updatedStock: StockMovements = {
            inventoryItemId: dto.inventoryItemId || stock.inventoryItemId,
            type: dto.type as StockMovementType || stock.type,
            quantity: dto.quantity || stock.quantity,
            reason: dto.reason || stock.reason,
            inventoryItem: stock.inventoryItem ?? {},
            createdAt: stock.createdAt,
        }

        return await this.stockRepo.UpdateStock(id, updatedStock);
    }

    async remove(id: string): Promise<{ stock: StockMovements, message: string }> {
        const stock = await this.stockRepo.FindById(id)
        if (!stock) {
            throw new NotFoundError(`Not Found any Stock Movement with this ID: ${id}`);
        }
        
        const removed = await this.stockRepo.RemoveStock(stock.id ?? id);
        if (!removed) {
            throw new NotFoundError(`Not Found any stock movement with this ID: ${id}`);
        }

        const inventory = await this.inventoryRepo.FindById(stock.inventoryItemId)
        if (!inventory) {
            throw new NotFoundError(`Not Found any InventoryItem with this ID: ${stock.inventoryItemId}`);
        }

        const updat = await this.inventoryRepo.UpdateInventory(
            inventory.id as string, { ...inventory, reservedQty: Number(inventory.reservedQty + stock.quantity) });
        if (!updat) {
            throw new BadRequestError(`Failed to update the reservedQty in ${inventory.id}`)
        }

        return removed;
    }
}