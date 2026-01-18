import { BadRequestError, NotFoundError } from "../../shared/errors";
import { ICategoryRepository } from "../category/category.repository";
import { ISupplierRepository } from "../supplier/supplier.repository";
import { IProductRepository } from "./product.repository";
import { Product } from "./product.type";
import { createProductSchemaDto, updateProductDto } from "./product.validation";

export class ProductService {
    constructor(
        private readonly productRepo: IProductRepository,
        private readonly categoryRepo: ICategoryRepository,
        private readonly supplierRepo: ISupplierRepository,
    ) { }

    async create(dto: createProductSchemaDto): Promise<Product> {
        const category = await this.categoryRepo.FindCategory(dto.categoryId);
        if (!category) {
            throw new NotFoundError(`Not Found any category with this ${dto.categoryId}`)
        }

        let supplier;
        if(dto.supplierId) {
            supplier = await this.supplierRepo.FindById(dto.supplierId);
            if (!supplier) {
                throw new NotFoundError(`Not Found any supplier with this ${dto.supplierId}`)
            }
        }

        const p: Product = {
            name: dto.name,
            sku: dto.sku,
            unit_of_measure: dto.unit_of_measure,
            description: dto.description,
            categoryId:  category.id ?? dto.categoryId,
            supplierId: dto.supplierId,
            category: category,
            supplier: supplier,
        }

        const product = await this.productRepo.CreateProduct(p);
        if (!product) {
            throw new BadRequestError(`Failed to create new product`);
        }
        return product
    }

    async findProduct(id: string): Promise<Product> {
        const product = await this.productRepo.FindProductById(id);
        if (!product) {
            throw new NotFoundError(`Not Found any product with this ID: ${id}`);
        }

        return product;
    }

    async fetchProducts(page: string, limit: string): Promise<Product[]> {
        const products = await this.productRepo.FetchProducts(page, limit);
        if (!products || products.length === 0) {
            throw new NotFoundError(`Not Found any product with this`);
        }

        return products;
    }

    async updateProduct(id: string, dto: updateProductDto): Promise<Product> {
        const product = await this.productRepo.FindProductById(id);
        if (!product) {
            throw new NotFoundError(`Not Found any product with this ID: ${id}`);
        }

        if (dto.categoryId) {
            const category = await this.categoryRepo.FindCategory(dto.categoryId);
            if (!category) {
                throw new NotFoundError(`Not Found any category with this ${dto.categoryId}`)
            }
        }

        if (dto.supplierId) {
            const supplier = await this.supplierRepo.FindById(dto.supplierId);
            if (!supplier) {
                throw new NotFoundError(`Not Found any supplier with this ${dto.supplierId}`)
            }
        }

        const updateProduct: Product = {
            sku: dto.sku ?? product.sku,
            name: dto.name ?? product.name,
            unit_of_measure: dto.unit_of_measure ?? product.unit_of_measure,
            description: dto.description ?? product.description,
            categoryId: dto.categoryId ?? product.categoryId,
            supplierId: dto.supplierId ?? product.supplierId,
            category: product.category,
            updatedAt: new Date(),
        }

        return await this.productRepo.UpdateProduct(product.id!.toString(), updateProduct)
    }

    async removeProduct(id: string): Promise<string> {
        const product = await this.productRepo.RemoveProduct(id);
        if (!product) {
            throw new NotFoundError(`Not Found any product with this ID: ${id}`);
        }

        return `Successfully removed product with ID: ${id}`;
    }

    async addSupplierToProduct(productId: string, supplierId: string): Promise<Product> {
        const product = await this.updateProduct(productId, { supplierId })

        return product
    }

}