import { BadRequestError, ConflictError, NotFoundError } from "../../shared/errors";
import { ISupplierRepository } from "./supplier.repository";
import { Supplier } from "./supplier.type";
import { CreateSupplierDto, UpdateSupplierDto } from "./supplier.validation";

export class SupplierService {
    constructor(private readonly supplierRepo: ISupplierRepository) { }

    async create(dto: CreateSupplierDto): Promise<Supplier> {
        const su: Supplier = {
            name: dto.name,
            email: dto.email,
            phone: dto.phone,
            address: dto.address,
        };

        const created_supplier = await this.supplierRepo.CreateSupplier(su);
        if (!created_supplier) {
            throw new ConflictError(`Failed to create a new supplier`);
        }

        return created_supplier;
    }
    async findbyId(id: string): Promise<Supplier> {
        const supplier = await this.supplierRepo.FindById(id);
        if (!supplier) {
            throw new NotFoundError(`Not Found a supplier with this ID: ${id}`);
        }
        return supplier;
    }

    async findByPhone(phone: string): Promise<Supplier> {
        const supplier = await this.supplierRepo.FindByPhone(phone);
        if (!supplier) {
            throw new NotFoundError(`Not Found a supplier with this phone: ${phone}`);
        }
        return supplier;
    }

    async update(id: string, dto: UpdateSupplierDto): Promise<Supplier> {
        const supplier = await this.supplierRepo.FindById(id);
        if (!supplier) {
            throw new NotFoundError(`Not Found a supplier with this ID: ${id}`);
        }

        const su: Supplier = {
            name: dto.name ?? supplier.name,
            email: dto.email ?? supplier.email,
            phone: dto.phone ?? supplier.phone,
            address: dto.address ?? supplier.address,
            updatedAt: new Date,
        }

        const updated = await this.supplierRepo.UpdateSupplier(supplier.id ?? id, su) 
        if (!updated) {
            throw new BadRequestError(`Failed to update this Supplier with ID: ${id}`);
        }

        return updated;
    }

    async fetch(page: number, limit: number): Promise<Supplier[]> {
        const suppliers = await this.supplierRepo.FetchSuppliers(page, limit);
        if (!suppliers || suppliers.length === 0) {
            throw new NotFoundError(`Not Found any suppliers`);
        }
        return suppliers;
    }

    async remove(id: string): Promise<string> { 
        const supplier = await this.supplierRepo.FindById(id);
        if (!supplier) {
            throw new NotFoundError(`Not Found a supplier with this ID: ${id}`);
        }

        return await this.supplierRepo.RemoveSupplier(id);
    }
}