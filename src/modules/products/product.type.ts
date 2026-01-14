export type Product = {
  id?: string;      
  sku:  string;            
  name:  string; 
  categoryId: string;
  category: Object,          
  description:  string;    
  unit_of_measure:  string;
  inventoryItems?: any[]
  createdAt?: Date;
  updatedAt?: Date; 
}