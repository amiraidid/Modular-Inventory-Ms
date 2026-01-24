import { BadRequestError, NotFoundError } from "../../shared/errors";
import { IPaymentRepository } from "./payment.repository";
import { createPaymentDto, paymentSchema, updatePaymentDto, updatePaymentSchema } from "./payment.validation";
import { Payment } from "./payment.type";
import { IInventoryOrderRepository } from "../inventoryOrder/inventoryOrder.repository";
import { PaymentMethod } from "../../shared/enums/payment-method.enum";
import { PaymentStatus } from "../../shared/enums/payment-status.enum";

export class PaymentService {
  constructor(
    private readonly paymentRepo: IPaymentRepository,
    private readonly orderRepo: IInventoryOrderRepository,
  ) {}

  async create(dto: createPaymentDto): Promise<Payment> {
    const parsed = paymentSchema.safeParse(dto);
    if (!parsed.success) {
      throw new BadRequestError("Invalid payload for creating a payment");
    }

    const order = await this.orderRepo.FindById(parsed.data.inventoryOrderId);
    if (!order) {
      throw new NotFoundError(`Not Found any order with this ID: ${parsed.data.inventoryOrderId}`);
    }

    const toCreate: Payment = {
      inventoryOrderId: parsed.data.inventoryOrderId,
      amount: parsed.data.amount,
      currency: parsed.data.currency ?? "USD",
      provider: parsed.data.provider ?? null,
      reference: parsed.data.reference ?? null,
      method: parsed.data.method as PaymentMethod,
      status: (parsed.data.status as PaymentStatus) ?? PaymentStatus.PENDING,
    };

    const created = await this.paymentRepo.CreatePayment(toCreate);
    if (!created) {
      throw new BadRequestError("Failed to create payment");
    }
    return created;
  }

  async findById(id: string): Promise<Payment> {
    const found = await this.paymentRepo.FindById(id);
    if (!found) {
      throw new NotFoundError(`Not Found any payment with this ID: ${id}`);
    }
    return found;
  }

  async fetchMany(page: number, limit: number): Promise<Payment[]> {
    const payments = await this.paymentRepo.FetchPayments(page, limit);
    if (!payments || payments.length === 0) {
      throw new NotFoundError("Not Found any payments");
    }
    return payments;
  }

  async update(id: string, dto: updatePaymentDto): Promise<Payment> {
    const parsed = updatePaymentSchema.safeParse(dto);
    if (!parsed.success) {
      throw new BadRequestError("Invalid payload for updating a payment");
    }

    const existing = await this.paymentRepo.FindById(id);
    if (!existing) {
      throw new NotFoundError(`Not Found any payment with this ID: ${id}`);
    }

    const updated: Payment = {
      id: existing.id,
      inventoryOrderId: existing.inventoryOrderId,
      amount: parsed.data.amount ?? existing.amount,
      currency: parsed.data.currency ?? existing.currency,
      provider: parsed.data.provider ?? existing.provider ?? null,
      reference: parsed.data.reference ?? existing.reference ?? null,
      method: (parsed.data.method as PaymentMethod) ?? existing.method,
      status: (parsed.data.status as PaymentStatus) ?? existing.status,
    } as Payment;

    return await this.paymentRepo.UpdatePayment(id, updated);
  }

  async remove(id: string): Promise<string> {
    const removed = await this.paymentRepo.RemovePayment(id);
    if (!removed) {
      throw new NotFoundError(`Not Found any payment with this ID: ${id}`);
    }
    return `Successfully removed payment with ID: ${id}`;
  }
}
