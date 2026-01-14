import { IWarehouseRepository } from "../../../modules/warehouse/warehouse.repository";
import { Warehouse } from "../../../modules/warehouse/warehouse.type";
import { BadRequestError, NotFoundError } from "../../errors";
import { WarehousePersistenceMapper } from "../mappers/warehouse.mapper";
import { prisma } from "../prisma";

export class WarehouseRepositoryPrisma implements IWarehouseRepository {

    async FindByCode(code: string): Promise<Warehouse> {
        const warehouse = await prisma.warehouse.findUnique({
            where: { code },
            include: { inventoryItems: true },
        });

        if(!warehouse) {
            throw new NotFoundError(`Not Found any Warehouse with this CODE: ${code}`)
        }
        
        return WarehousePersistenceMapper({ ...warehouse, location: warehouse.location ?? '' });
    }

    async CreateWarehouse(warehouse: Warehouse): Promise<Warehouse> {
        const w = await prisma.warehouse.create({
            data: {
                code: warehouse.code,
                name: warehouse.name,
            },
            include: { inventoryItems: true }
        });

        if (!w) {
            throw new BadRequestError(`Failed to create new warehouse`)
        }

        return WarehousePersistenceMapper({ ...w, location: w.location ?? '' });
    }

    async FindById(id: string): Promise<Warehouse> {
        const warehouse = await prisma.warehouse.findUnique({
            where: { id },
            include: { inventoryItems: true },
        });

        if(!warehouse) {
            throw new NotFoundError(`Not Found any Warehouse with this ID: ${id}`)
        }
        
        return WarehousePersistenceMapper({ ...warehouse, location: warehouse.location ?? '' });
    }

    async FetchWarehouses(page: string, limit: string): Promise<Warehouse[]> {
        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const limitNum = Math.max(1, parseInt(limit, 10) || 10);

        const warehouses = await prisma.warehouse.findMany({
            skip: (pageNum - 1) * limitNum,
            take: limitNum,
            include: { inventoryItems: true },
        });
        if (!warehouses || warehouses.length <= 0) {
            throw new NotFoundError('Not Found any Warehouses.')
        }
        return warehouses.map(w => WarehousePersistenceMapper({ ...w, location: w.location ?? '' }))
    }

    async UpdateWarehouse(id: string, warehouse: Warehouse): Promise<Warehouse> {
        const existing = await prisma.warehouse.findUnique({
            where: { id },
        });

        if (!existing) {
            throw new NotFoundError(`Not Found any Warehouse with this ID: ${id}`);
        }

        const updated = await prisma.warehouse.update({
            where: { id },
            data: {
                code: warehouse.code,
                name: warehouse.name,
                location: warehouse.location ?? null,
            },
            include: { inventoryItems: true },
        });

        return WarehousePersistenceMapper({ ...updated, location: updated.location ?? '' });
    }

    async RemoveWarehouse(id: string): Promise<string> {
        const existing = await prisma.warehouse.findUnique({
            where: { id },
        });

        if (!existing) {
            throw new NotFoundError(`Not Found any Warehouse with this ID: ${id}`);
        }

        await prisma.warehouse.delete({
            where: { id },
        });

        return id;
    }

}