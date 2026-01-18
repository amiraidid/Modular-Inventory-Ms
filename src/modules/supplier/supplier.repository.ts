import { Supplier } from "./supplier.type";

export interface ISupplierRepository {
    CreateSupplier(supplier: Supplier): Promise<Supplier>;
    FindById(id: string): Promise<Supplier>;
    FindByPhone(phone: string): Promise<Supplier>;
    FetchSuppliers(page: number, limit: number): Promise<Supplier[]>;
    UpdateSupplier(id: string, supplier: Supplier): Promise<Supplier>;
    RemoveSupplier(id: string): Promise<string>;
}