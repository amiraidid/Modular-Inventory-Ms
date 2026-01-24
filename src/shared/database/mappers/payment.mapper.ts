import { Payment } from "../../../modules/payment/payment.type";
import { PaymentMethod } from "../../enums/payment-method.enum";
import { PaymentStatus } from "../../enums/payment-status.enum";

type Raw = {
  id: string;
  inventoryOrderId: string;
  amount: any;
  currency: string;
  provider: string | null;
  reference: string | null;
  method: PaymentMethod;
  status: PaymentStatus;
  inventoryOrder?: any;
  createdAt: Date;
  updatedAt: Date;
};

export function PaymentPersistenceMapper(raw: Raw): Payment {
  return {
    id: raw.id,
    inventoryOrderId: raw.inventoryOrderId,
    amount: Number(raw.amount),
    currency: raw.currency,
    provider: raw.provider,
    reference: raw.reference,
    method: raw.method,
    status: raw.status,
    inventoryOrder: raw.inventoryOrder ?? undefined,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
}
