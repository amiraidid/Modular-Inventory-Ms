import { BadRequestError, ConflictError, NotFoundError } from "../../shared/errors";
import { IPurchaseOrderRepository } from "./purchaseOrder.repository";
import { PurchaseOrder, PurchaseOrderItem } from "./purchaseOrder.type";
import { CreatePurchaseOrderDto, updatePurchaseOrderSchema, UpdatePurchaseOrderDto, createPurchaseOrderSchema } from "./purchaseOrder.validation";
import { PurchaseOrderStatus } from "../../shared/enums/purchase-order-status.enum";

export class PurchaseOrderService {
  constructor(private readonly repo: IPurchaseOrderRepository) {}

  async create(dto: CreatePurchaseOrderDto): Promise<PurchaseOrder> {
    const parsed = createPurchaseOrderSchema.safeParse(dto);
    if (!parsed.success) {
      throw new BadRequestError("Invalid payload for creating a purchase order");
    }

    const items: PurchaseOrderItem[] = parsed.data.items.map((i) => ({
      productId: i.productId,
      quantity: i.quantity,
      unitCost: i.unitCost,
    }));

    const po: PurchaseOrder = {
      poNumber: parsed.data.poNumber,
      supplierId: parsed.data.supplierId,
      status: parsed.data.status ?? PurchaseOrderStatus.DRAFT,
      expectedDate: parsed.data.expectedDate ? new Date(parsed.data.expectedDate) : null,
      items,
    };

    const created = await this.repo.CreatePO(po);
    if (!created) {
      throw new ConflictError("Failed to create a new purchase order");
    }
    return created;
  }

  async findById(id: string): Promise<PurchaseOrder> {
    const found = await this.repo.FindById(id);
    if (!found) {
      throw new NotFoundError(`Not Found a purchase order with this ID: ${id}`);
    }
    return found;
  }

  async fetch(page: number, limit: number): Promise<PurchaseOrder[]> {
    const orders = await this.repo.FetchPO(page, limit);
    if (!orders || orders.length === 0) {
      throw new NotFoundError("Not Found any purchase orders");
    }
    return orders;
  }

  async update(id: string, dto: UpdatePurchaseOrderDto): Promise<PurchaseOrder> {
    const parsed = updatePurchaseOrderSchema.safeParse(dto);
    if (!parsed.success) {
      throw new BadRequestError("Invalid payload for updating purchase order");
    }

    const existing = await this.repo.FindById(id);
    if (!existing) {
      throw new NotFoundError(`Not Found a purchase order with this ID: ${id}`);
    }

    const po: PurchaseOrder = {
      poNumber: parsed.data.poNumber ?? existing.poNumber,
      supplierId: parsed.data.supplierId ?? existing.supplierId,
      status: parsed.data.status ?? existing.status,
      expectedDate:
        parsed.data.expectedDate === undefined
          ? existing.expectedDate ?? null
          : parsed.data.expectedDate
          ? new Date(parsed.data.expectedDate)
          : null,
    };

    const updated = await this.repo.UpdatePO(existing.id ?? id, po);
    if (!updated) {
      throw new BadRequestError(`Failed to update this Purchase Order with ID: ${id}`);
    }
    return updated;
  }

  async remove(id: string): Promise<string> {
    const existing = await this.repo.FindById(id);
    if (!existing) {
      throw new NotFoundError(`Not Found a purchase order with this ID: ${id}`);
    }
    return await this.repo.RemovePO(id);
  }
}
