export interface Supplier {
  id?: string;
  name: string;        
  email: string;
  phone: string;
  address: string;
  products?: any[];
  purchaseOrders?: any[];
  createdAt?: Date; 
  updatedAt?: Date;
}