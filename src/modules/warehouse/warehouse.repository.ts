import { Warehouse } from "./warehouse.type";

export interface IWarehouseRepository {
    FindByCode(code: string): Promise<Warehouse>;
    CreateWarehouse(warehouse: Warehouse): Promise<Warehouse>;
    FindById(id: string): Promise<Warehouse>;
    FetchWarehouses(page: string, limit: string): Promise<Warehouse[]>;
    UpdateWarehouse(id: string, warehouse: Warehouse): Promise<Warehouse>;
    RemoveWarehouse(id: string): Promise<string>;
}