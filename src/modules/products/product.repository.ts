import { Product } from "./product.type";

export interface IProductRepository {
    CreateProduct(product: Product): Promise<Product>;
    FindProductById(id: string): Promise<Product>;
    FetchProducts(page: string, limit: string): Promise<Product[]>;
    UpdateProduct(id: string, product: Product): Promise<Product>;
    RemoveProduct(id: string): Promise<string>;
    AssignSupplierToProduct(productId: string, supplierId: string): Promise<Product>;
}