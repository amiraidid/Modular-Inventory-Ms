import { IStockReservationRepository } from "./stockReservation.repository";
import { StockReservation } from "./stockReservation.type";
import { createStockReservationDto, updateStockReservationDto } from "./stockReservation.validation";
import { BadRequestError, NotFoundError } from "../../shared/errors";
import { ICustomerRepository } from "../customers/customers.repository";
import { IInventoryItemRepository } from "../inventoryItem/inventoryItem.repository";
import { IInventoryOrderRepository } from "../inventoryOrder/inventoryOrder.repository";

export class StockReservationService {
	constructor(private readonly reservationRepo: IStockReservationRepository, 
        private readonly customerRepo: ICustomerRepository,
        private readonly inventoryRepo: IInventoryItemRepository,
        private readonly orderRepo: IInventoryOrderRepository,
    ) {}

	async create(dto: createStockReservationDto): Promise<StockReservation> {

        const customer = await this.customerRepo.FindCustomerById(dto.customerId);
        if (!customer) {
            throw new NotFoundError(`Not Found any customer with this ID: ${dto.customerId}`);
        }

        const inventory = await this.inventoryRepo.FindById(dto.inventoryItemId);
        if (!inventory) {
            throw new NotFoundError(`Not Found any Item with this ID: ${dto.inventoryItemId}`);
        }

        const order = await this.orderRepo.FindById(dto.orderId);
        if (!order) {
            throw new NotFoundError(`Not Found any Order with this ID: ${dto.orderId}`);
        }

        const created: StockReservation = {
            quantity: dto.quantity,
            expiresAt: dto.expiresAt,
            inventoryItemId: inventory.id ?? '',
            inventoryItem: inventory,
            customerId: customer.id ?? '',
            customer: customer,
            orderId: order.id ?? '',
            order: order,
            createdAt: new Date(),
        }

		const reservation = await this.reservationRepo.CreateReservation(created);
		if (!reservation) {
			throw new BadRequestError("Failed to create stock reservation");
		}

        const updatedInventory = await this.inventoryRepo.UpdateInventory(
            reservation.inventoryItemId, { ...inventory, quantity: Number(inventory.quantity - reservation.quantity) });
        if (!updatedInventory) {
            throw new BadRequestError(`Failed to update the quantity of Inventory: ${reservation.inventoryItemId}`)
        }

		return reservation;
	}

	async findById(id: string): Promise<StockReservation> {
		const reservation = await this.reservationRepo.FindById(id);
		if (!reservation) {
			throw new NotFoundError(`Not Found any reservation with this ID: ${id}`);
		}
		return reservation;
	}

	async fetchMany(page: number, limit: number): Promise<StockReservation[]> {
		const reservations = await this.reservationRepo.FetchReservations(page, limit);
		if (!reservations || reservations.length === 0) {
			throw new NotFoundError("Not Found any reservations");
		}
		return reservations;
	}

	async update(id: string, dto: updateStockReservationDto): Promise<StockReservation> {
		const existing = await this.reservationRepo.FindById(id);
		if (!existing) {
			throw new NotFoundError(`Not Found any reservation with this ID: ${id}`);
		}

		const updated: StockReservation = {
			id: existing.id,
			inventoryItemId: dto.inventoryItemId ?? existing.inventoryItemId,
			orderId: dto.orderId ?? existing.orderId,
			customerId: dto.customerId ?? existing.customerId,
			quantity: dto.quantity ?? existing.quantity,
			expiresAt: dto.expiresAt ?? existing.expiresAt,
			updatedAt: new Date(),
		} as StockReservation;

		return await this.reservationRepo.UpdateReservation(id, updated);
	}

	async remove(id: string): Promise<{stock: StockReservation, message: string}> {
        const stock = await this.reservationRepo.FindById(id)
        if (!stock) {
            throw new NotFoundError(`Not Found any stock reservation with this ID: ${id}`);
        }

        const stock_reserved_quantity = stock.quantity;

		const removed = await this.reservationRepo.RemoveReservation(stock.id ?? id);
		if (!removed) {
			throw new NotFoundError(`Not Found any reservation with this ID: ${id}`);
		}
        
        const inventory = await this.inventoryRepo.FindById(removed.stock.inventoryItemId);
        if (!inventory) {
            throw new NotFoundError(`Not Found any inventoryItem with this ID: ${removed.stock.inventoryItemId}`);
        }

        const updatedInventory = this.inventoryRepo.UpdateInventory(
            inventory.id ?? '', { ...inventory, quantity: Number( inventory.quantity + stock_reserved_quantity) });
        if (!updatedInventory) {
            throw new BadRequestError(`Failed to update this Inventory: ${inventory.id}`);
        }

        return removed;
    }
}
