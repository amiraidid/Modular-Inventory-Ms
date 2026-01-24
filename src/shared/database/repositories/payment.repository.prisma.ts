import { prisma } from "../prisma";
import { IPaymentRepository } from "../../../modules/payment/payment.repository";
import { Payment } from "../../../modules/payment/payment.type";
import { BadRequestError, NotFoundError } from "../../errors";
import { PaymentPersistenceMapper } from "../mappers/payment.mapper";

export class PaymentRepositoryPrisma implements IPaymentRepository {
  async CreatePayment(payment: Payment): Promise<Payment> {
    const created = await prisma.payment.create({
      data: {
        inventoryOrderId: payment.inventoryOrderId,
        amount: payment.amount as any,
        currency: payment.currency ?? "USD",
        provider: payment.provider ?? null,
        reference: payment.reference ?? null,
        method: payment.method as any,
        status: (payment.status as any) ?? undefined,
      },
      include: { inventoryOrder: true },
    });

    if (!created) {
      throw new BadRequestError("Failed to create payment");
    }
    return PaymentPersistenceMapper(created as any);
  }

  async FindById(id: string): Promise<Payment> {
    const found = await prisma.payment.findUnique({
      where: { id },
      include: { inventoryOrder: true },
    });
    if (!found) {
      throw new NotFoundError(`Not Found any payment with this ${id}`);
    }
    return PaymentPersistenceMapper(found as any);
  }

  async FetchPayments(page: number, limit: number): Promise<Payment[]> {
    const take = Math.max(1, limit || 10);
    const skip = Math.max(0, (Math.max(1, page || 1) - 1) * take);

    const payments = await prisma.payment.findMany({
      skip,
      take,
      orderBy: { createdAt: "desc" },
      include: { inventoryOrder: true },
    });

    if (!payments || payments.length <= 0) {
      throw new NotFoundError("Not Found any payments");
    }
    return payments.map((p) => PaymentPersistenceMapper(p as any));
  }

  async UpdatePayment(id: string, payment: Payment): Promise<Payment> {
    const existing = await prisma.payment.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundError(`Not Found any payment with this ${id}`);
    }
    const updated = await prisma.payment.update({
      where: { id },
      data: {
        amount: (payment.amount ?? existing.amount) as any,
        currency: payment.currency ?? existing.currency,
        provider: payment.provider ?? existing.provider,
        reference: payment.reference ?? existing.reference,
        method: (payment.method as any) ?? existing.method,
        status: (payment.status as any) ?? existing.status,
      },
      include: { inventoryOrder: true },
    });
    return PaymentPersistenceMapper(updated as any);
  }

  async RemovePayment(id: string): Promise<string> {
    const existing = await prisma.payment.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundError(`Not Found any payment with this ${id}`);
    }
    await prisma.payment.delete({ where: { id } });
    return id;
  }
}
