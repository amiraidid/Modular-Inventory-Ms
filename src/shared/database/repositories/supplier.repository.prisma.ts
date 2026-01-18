import { prisma } from "../prisma";
import { Supplier } from "../../../modules/supplier/supplier.type";
import { ISupplierRepository } from "../../../modules/supplier/supplier.repository";
import { BadRequestError, ConflictError, NotFoundError } from "../../errors";
import { supplierPersistenceMapper } from "../mappers/supplier.mapper";

export class SupplierRepositoryPrisma implements ISupplierRepository {
    async CreateSupplier(supplier: Supplier): Promise<Supplier> {
        const su = await prisma.supplier.findUnique({
            where: { email: supplier.email },
        });

        if (su) {
            throw new BadRequestError(`Found a Supplier with this email: ${supplier.email}`)
        }

        const supp = await prisma.supplier.create({
            data: {
                name: supplier.name,
                email: supplier.email,
                phone: supplier.phone,
                address: supplier.address,
            }
        })

        if (!supp) {
            throw new ConflictError(`Failed to create a new Supplier, try again`)
        }

        return supplierPersistenceMapper(supp)
    }
    async FindById(id: string): Promise<Supplier> {
        const supplier = await prisma.supplier.findUnique({
            where: { id },
            include: { products: true }
        });

        if (!supplier) {
            throw new NotFoundError(`Not found any Supplier with this ID: ${id}`)
        }
        return supplierPersistenceMapper(supplier);
    }
    async FindByPhone(phone: string): Promise<Supplier> {
        const supplier = await prisma.supplier.findFirst({
            where: { phone },
            include: { products: true }
        })

        if (!supplier) {
            throw new NotFoundError(`Not found any Supplier with this Phone: ${phone}`)
        }
        return supplierPersistenceMapper(supplier);
    }
    async FetchSuppliers(page: number, limit: number): Promise<Supplier[]> {
        const pageNum = Math.max(1, page || 1);
        const limitNum = Math.max(1, limit || 10);

        const suppliers = await prisma.supplier.findMany({
            skip: (pageNum - 1) * limitNum,
            take: limitNum,
        });

        if (!suppliers || suppliers.length <= 0) {
            throw new NotFoundError('Not Found any Products');
        }

        return suppliers.map(s => supplierPersistenceMapper(s));
    }
    async UpdateSupplier(id: string, supplier: Supplier): Promise<Supplier> {
        const su = await prisma.supplier.findUnique({
            where: { id },
            include: { products: true }
        });

        if (!su) {
            throw new NotFoundError(`Not found any Supplier with this ID: ${id}`)
        }

        const updated = await prisma.supplier.update({
            where: { id: su.id },
            data: {
                name: supplier.name ?? su.name,
                email: supplier.email ?? su.email,
                phone: supplier.phone ?? su.phone,
                address: supplier.address ?? su.address
            }
        });
        return supplierPersistenceMapper(updated)
    }
    async RemoveSupplier(id: string): Promise<string> {
        const su = await prisma.supplier.findUnique({
            where: { id }
        });

        if (!su) {
            throw new NotFoundError(`Not found any Supplier with this ID: ${id}`)
        }

        await prisma.supplier.delete({ where: { id: su.id }})

        return `Successfully Removed`
    }

}
