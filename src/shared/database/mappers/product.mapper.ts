import { Product } from "../../../modules/products/product.type";

type Raw = {
  id: string;      
  sku: string;            
  name: string;           
  description: string;
  categoryId: string;
  category: object;    
  unit_of_measure: string;
  inventoryItems?: any[],
  createdAt: Date;
  updatedAt: Date; 
}

export function ProductRepositoryMappper (raw: Raw): Product {
    return {
        id: raw.id,
        sku: raw.sku,
        name: raw.name,
        description: raw.description,
        unit_of_measure: raw.unit_of_measure,
        categoryId: raw.categoryId,
        category: raw.category,
        inventoryItems: raw.inventoryItems ?? [],
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
    }
}