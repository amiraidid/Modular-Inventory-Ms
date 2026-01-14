import { IInventoryItemRepository } from "./inventoryItem.repository";
import { inventoryItem } from "./inventoryItem.type";
import { createInventoryItemDto, updateInventoryItemDto } from "./inventoryItem.validation";
import { BadRequestError, NotFoundError } from "../../shared/errors";
import { IProductRepository } from "../products/product.repository";
import { IWarehouseRepository } from "../warehouse/warehouse.repository";

export class inventoryItemService {
    constructor(
        private readonly inventoryRepo: IInventoryItemRepository,
        private readonly productRepo: IProductRepository,
        private readonly warehouseRepo: IWarehouseRepository,
    ) {}

    async create(dto: createInventoryItemDto): Promise<inventoryItem> {

        const product = await this.productRepo.FindProductById(dto.productId);
        if (!product) {
            throw new NotFoundError(`Not found a Product with this ID: ${dto.productId}`);
        }
        if (!product.id) {
            throw new BadRequestError(`Product record is missing an id for ID: ${dto.productId}`);
        }

        const warehouse = await this.warehouseRepo.FindById(dto.warehouseId)
        if (!warehouse) {
            throw new NotFoundError(`Not found a Warehouse with this ID: ${dto.warehouseId}`);
        }
        if (!warehouse.id) {
            throw new BadRequestError(`Warehouse record is missing an id for ID: ${dto.warehouseId}`);
        }

        const inventory: inventoryItem = {
            quantity: dto.quantity,
            reservedQty: dto.reservedQty,
            warehouseId: warehouse.id,
            warehouse: warehouse,
            productId: product.id,
            product: product,
        }

        const item = await this.inventoryRepo.CreateInventoryItem(inventory);
        if (!item) {
            throw new BadRequestError('Failed to create inventory item');
        }

        return item;
    }

    async findbyId(id: string): Promise<inventoryItem> {
        const item = await this.inventoryRepo.FindById(id);
        if (!item) {
            throw new NotFoundError(`Not Found any inventory item with this ID: ${id}`);
        }

        return item;
    }

    async fetchMany(page: number, limit: number): Promise<inventoryItem[]> {
        const items = await this.inventoryRepo.FetchInventories(page, limit);
        if (!items || items.length === 0) {
            throw new NotFoundError('Not Found any inventory items');
        }

        return items;
    }

    async update(id: string, dto: updateInventoryItemDto): Promise<inventoryItem> {
        const item = await this.inventoryRepo.FindById(id);
        if (!item) {
            throw new NotFoundError(`Not Found any inventory item with this ID: ${id}`);
        }

        const updatedItem: inventoryItem = {
            id: item.id,
            quantity: dto.quantity ?? item.quantity,
            reservedQty: dto.reservedQty ?? item.reservedQty,
            productId: dto.productId ?? item.productId,
            warehouseId: dto.warehouseId ?? item.warehouseId,
            updatedAt: new Date(),
        } as inventoryItem;

        return await this.inventoryRepo.UpdateInventory(id, updatedItem);
    }

    async remove(id: string): Promise<string> {
        const removed = await this.inventoryRepo.RemoveInventory(id);
        if (!removed) {
            throw new NotFoundError(`Not Found any inventory item with this ID: ${id}`);
        }

        return `Successfully removed inventory item with ID: ${id}`;
    }
}