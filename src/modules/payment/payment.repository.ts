import { Payment } from "./payment.type";

export interface IPaymentRepository {
  CreatePayment(payment: Payment): Promise<Payment>;
  FindById(id: string): Promise<Payment>;
  FetchPayments(page: number, limit: number): Promise<Payment[]>;
  UpdatePayment(id: string, payment: Payment): Promise<Payment>;
  RemovePayment(id: string): Promise<string>;
}
