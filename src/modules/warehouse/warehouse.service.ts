import { IWarehouseRepository } from "./warehouse.repository";
import { Warehouse } from "./warehouse.type";
import { createWarehouseDto, updateWarehouseDto } from "./warehouse.validation";
import { BadRequestError, ConflictError, NotFoundError } from "../../shared/errors";

export class WarehouseService {
    constructor (private readonly warehouseRepo: IWarehouseRepository) {} 

    async findByCode(code: string): Promise<Warehouse> {
        const warehouse = await this.warehouseRepo.FindByCode(code);
        if (!warehouse) {
            throw new NotFoundError(`Not Found any warehouse with this code: ${code}`);
        }

        return warehouse;
    }

    async create(dto: createWarehouseDto): Promise<Warehouse> {

        let warehouse_exist: Warehouse | null = null;
        try {
            warehouse_exist = await this.warehouseRepo.FindByCode(dto.code);
        } catch (err) {
            if (!(err instanceof NotFoundError)) throw err;
        }

        if (warehouse_exist) {
            throw new ConflictError(`A Warehouse with this Code: ${dto.code} Already Exist`)
        }

        const warehouse = await this.warehouseRepo.CreateWarehouse(dto as Warehouse);
        if (!warehouse) {
            throw new BadRequestError(`Failed to create new warehouse`);
        }

        return warehouse;
    }

    async find(id: string): Promise<Warehouse> {
        const warehouse = await this.warehouseRepo.FindById(id);
        if (!warehouse) {
            throw new NotFoundError(`Not Found any warehouse with this ID: ${id}`);
        }

        return warehouse;
    }

    async fetch(page: string, limit: string): Promise<Warehouse[]> {
        const warehouses = await this.warehouseRepo.FetchWarehouses(page, limit);
        if (!warehouses || warehouses.length === 0) {
            throw new NotFoundError(`Not Found any warehouse with this`);
        }

        return warehouses;
    }

    async update(id: string, dto: updateWarehouseDto): Promise<Warehouse> {
        const warehouse = await this.warehouseRepo.FindById(id);
        if (!warehouse) {
            throw new NotFoundError(`Not Found any warehouse with this ID: ${id}`);
        }

        const updateWarehouse: Warehouse = {
            code: dto.code || warehouse.code,
            name: dto.name || warehouse.name,
            location: dto.location || warehouse.location,
            updatedAt: new Date(),
        }

        return await this.warehouseRepo.UpdateWarehouse(warehouse.id!.toString(), updateWarehouse)
    }

    async remove(id: string): Promise<string> {
        const removed = await this.warehouseRepo.RemoveWarehouse(id);
        if (!removed) {
            throw new NotFoundError(`Not Found any warehouse with this ID: ${id}`);
        }

        return `Successfully removed warehouse with ID: ${id}`;
    }
}