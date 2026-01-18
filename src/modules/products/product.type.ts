export type Product = {
  id?: string | undefined;      
  sku:  string;            
  name:  string; 
  categoryId: string;
  supplierId?: string | undefined;
  category: Object,          
  supplier?: Object | undefined,          
  description:  string;    
  unit_of_measure:  string;
  inventoryItems?: any[] | undefined;
  createdAt?: Date | undefined;
  updatedAt?: Date | undefined; 
}