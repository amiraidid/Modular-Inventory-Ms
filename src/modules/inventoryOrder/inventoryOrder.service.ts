import { IInventoryOrderRepository } from "./inventoryOrder.repository";
import { InventoryOrder, InventoryOrderItem } from "./inventoryOrder.type";
import { createInventoryOrderDto, inventoryOrderSchema, updateInventoryOrderDto } from "./inventoryOrder.validation";
import { BadRequestError, NotFoundError } from "../../shared/errors";
import { ICustomerRepository } from "../customers/customers.repository";
import { InventoryOrderStatus } from "../../shared/enums/inventory-order-status.enum";
import { NotificationType } from "../../shared/enums/notification-type.enum";
import { NotificationSeverity } from "../../shared/enums/notification-severity.enum";
import { NotificationChannel } from "../../shared/enums/notification-channel.enum";
import { NotificationStatus } from "../../shared/enums/notification-status.enum";
import { INotificationRepository } from "../notification/notification.repository";

export class InventoryOrderService {
	constructor(
		private readonly orderRepo: IInventoryOrderRepository,
		private readonly customerRepo: ICustomerRepository,
		private readonly notificationRepo: INotificationRepository,
	) { }

	async create(dto: createInventoryOrderDto, initiatorUserId?: string): Promise<InventoryOrder> {
		const parsed = inventoryOrderSchema.safeParse(dto);
		if (!parsed.success) {
			throw new BadRequestError("Invalid payload for creating an Inventory order");
		}

		const customer = await this.customerRepo.FindCustomerById(dto.customerId);
		if (!customer) {
			throw new NotFoundError(`Not Found any Customer with this ID: ${dto.customerId}`);
		}

		const items: InventoryOrderItem[] = parsed.data.orderItems.map((i) => ({
			productId: i.productId,
			quantity: i.quantity,
			unitPrice: i.unitPrice,
			warehouseId: i.warehouseId,
		}));

		const created: InventoryOrder = {
			status: dto.status as InventoryOrderStatus,
			externalRef: dto.externalRef ?? '',
			customerId: customer.id ?? '',
			customer: customer ?? {},
			orderItems: items,
		}

		const order = await this.orderRepo.CreateOrder(created);
		if (!order) {
			throw new BadRequestError("Failed to create an inventory order");
		}

		await this.notificationRepo.Create({
			type: NotificationType.GENERAL,
			severity: NotificationSeverity.INFO,
			channel: NotificationChannel.IN_APP,
			status: NotificationStatus.SENT,
			title: "Order Created",
			message: "You have successfully created an order.",
			recipientUserId: initiatorUserId,
		});

		return order;
	}

	async findById(id: string): Promise<InventoryOrder> {
		const order = await this.orderRepo.FindById(id);
		if (!order) {
			throw new NotFoundError(`Not Found any order with this ID: ${id}`);
		}
		return order;
	}

	async fetchMany(page: number, limit: number): Promise<InventoryOrder[]> {
		const orders = await this.orderRepo.FetchOrders(page, limit);
		if (!orders || orders.length === 0) {
			throw new NotFoundError("Not Found any orders");
		}
		return orders;
	}

	async update(id: string, dto: updateInventoryOrderDto): Promise<InventoryOrder> {
		const existing = await this.orderRepo.FindById(id);
		if (!existing) {
			throw new NotFoundError(`Not Found any order with this ID: ${id}`);
		}

		const updated: InventoryOrder = {
			id: existing.id,
			externalRef: dto.externalRef ?? existing.externalRef ?? null,
			customerId: dto.customerId ?? existing.customerId,
			status: dto.status ?? existing.status,
			updatedAt: new Date(),
		} as InventoryOrder;

		return await this.orderRepo.UpdateOrder(id, updated);
	}

	async remove(id: string): Promise<string> {
		const removed = await this.orderRepo.RemoveOrder(id);
		if (!removed) {
			throw new NotFoundError(`Not Found any order with this ID: ${id}`);
		}
		return `Successfully removed order with ID: ${id}`;
	}
}
