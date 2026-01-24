import { PaymentMethod } from "../../shared/enums/payment-method.enum";
import { PaymentStatus } from "../../shared/enums/payment-status.enum";


export interface Payment {
  id?: string;
  inventoryOrderId: string;
  amount: number;
  currency?: string;
  provider?: string | null;
  reference?: string | null;
  method: PaymentMethod;
  status: PaymentStatus;
  inventoryOrder?: any;
  createdAt?: Date;
  updatedAt?: Date;
}
