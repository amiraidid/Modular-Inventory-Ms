import { IProductRepository } from "../../../modules/products/product.repository";
import { Product } from "../../../modules/products/product.type";
import { BadRequestError, ConflictError, NotFoundError } from "../../errors";
import { ProductRepositoryMappper } from "../mappers/product.mapper";
import { prisma } from "../prisma";

export class ProductRepositoryPrisma implements IProductRepository {
    
    async CreateProduct(product: Product): Promise<Product> {
        const p = await prisma.product.create({
            data: {
                sku: product.sku,
                name: product.name,
                unit_of_measure: product.unit_of_measure,
                description: product.description,
                categoryId: product.categoryId,
                supplierId: product.supplierId ?? null,
            },
            include: { category: true, supplier: true }
        })

        if (!p) {
            throw new BadRequestError('Failed to create product')
        }

        return ProductRepositoryMappper(p);
    }

    async FindProductById(id: string): Promise<Product> {
        const product = await prisma.product.findUnique({
            where: { id },
            include: { category: true, supplier: true }
        });

        if (!product) {
            throw new NotFoundError(`Not Found any product with this ${id}`);
        }

        return ProductRepositoryMappper(product);
    }

    async FetchProducts(page: string, limit: string): Promise<Product[]> {
        const pageNum = Math.max(1, parseInt(page, 10) || 1);
        const limitNum = Math.max(1, parseInt(limit, 10) || 10);

        const products = await prisma.product.findMany({
            skip: (pageNum - 1) * limitNum,
            take: limitNum,
            include: { category: true }
        });

        if (!products || products.length <= 0) {
            throw new NotFoundError('Not Found any Products');
        }

        return products.map(p => ProductRepositoryMappper(p));
    }

    async UpdateProduct(id: string, product: Product): Promise<Product> {
        const updated = await prisma.product.update({
            where: { id },
            data: {
                sku: product.sku?.toString(),
                name: product.name?.toString(),
                unit_of_measure: product.unit_of_measure?.toString(),
                description: product.description?.toString(),
                categoryId: product.categoryId,
                supplierId: product.supplierId ?? null,
            },
            include: { category: true }
        });

        if (!updated) {
            throw new NotFoundError(`Not Found any product with this ${id}`);
        }

        return ProductRepositoryMappper(updated);
    }

    async RemoveProduct(id: string): Promise<string> {
        const product = await prisma.product.findUnique({
            where: { id },
        });

        if (!product) {
            throw new NotFoundError(`Not Found any product with this ${id}`);
        }

        await prisma.product.delete({
            where: { id },
        });

        return id;
    }

    async AssignSupplierToProduct(productId: string, supplierId: string): Promise<Product> {
        const product = await prisma.product.findUnique({
            where: { id: productId, }
        });

        if (!product) {
            throw new NotFoundError(`Not Found any product with this ${productId}`);
        }

        const updated = await prisma.product.update({
            where: { id: product.id },
            data: {
                supplierId: supplierId
            },
            include: { category: true, supplier: true }
        });

        if (!updated) {
            throw new ConflictError(`Failed to Assign Supplier to this Product ${product.name}`)
        }

        return ProductRepositoryMappper(updated);

    }

}