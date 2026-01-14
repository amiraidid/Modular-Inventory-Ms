import { IStockReservationRepository } from "../../../modules/stockReservation/stockReservation.repository";
import { StockReservation } from "../../../modules/stockReservation/stockReservation.type";
import { StockReservationPersistenceMapper } from "../mappers/stock-reservation.mapper";
import { BadRequestError, NotFoundError } from "../../errors";
import { prisma } from "../prisma";

export class StockReservationRepositoryPrisma implements IStockReservationRepository {
    async CreateReservation(reservation: StockReservation): Promise<StockReservation> {
        const created = await prisma.stockReservation.create({
            data: {
                inventoryItemId: reservation.inventoryItemId,
                orderId: reservation.orderId,
                customerId: reservation.customerId,
                quantity: reservation.quantity,
                expiresAt: reservation.expiresAt,
            },
            include: { inventoryItem: true, order: true, customer: true }
        });

        if (!created) {
            throw new BadRequestError('Failed to create stock reservation');
        }

        return StockReservationPersistenceMapper(created as any);
    }
    async FindById(id: string): Promise<StockReservation> {
        const reservation = await prisma.stockReservation.findUnique({
            where: { id },
            include: { inventoryItem: true, order: true, customer: true }
        });

        if (!reservation) {
            throw new NotFoundError(`Not Found any reservation with this ${id}`);
        }

        return StockReservationPersistenceMapper(reservation as any);
    }
    async FetchReservations(page: number, limit: number): Promise<StockReservation[]> {
        const take = Math.max(1, limit);
        const skip = Math.max(0, (Math.max(1, page) - 1) * take);

        const reservations = await prisma.stockReservation.findMany({
            skip,
            take,
            include: { inventoryItem: true, order: true, customer: true }
        });

        if (!reservations || reservations.length <= 0) {
            throw new NotFoundError('Not Found any reservations');
        }

        return reservations.map(r => StockReservationPersistenceMapper(r as any));
    }
    async UpdateReservation(id: string, reservation: StockReservation): Promise<StockReservation> {
        const existing = await prisma.stockReservation.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundError(`Not Found any reservation with this ${id}`);
        }

        const updated = await prisma.stockReservation.update({
            where: { id },
            data: {
                inventoryItemId: reservation.inventoryItemId,
                orderId: reservation.orderId,
                customerId: reservation.customerId,
                quantity: reservation.quantity,
                expiresAt: reservation.expiresAt,
            },
            include: { inventoryItem: true, order: true, customer: true }
        });

        return StockReservationPersistenceMapper(updated as any);
    }
    async RemoveReservation(id: string): Promise<{ stock: StockReservation, message: string }> {
        const existing = await prisma.stockReservation.findUnique(
            { where: { id }, include: { inventoryItem: true, order: true, customer: true } });
        if (!existing) {
            throw new NotFoundError(`Not Found any reservation with this ${id}`);
        }

        const deleted = await prisma.stockReservation.delete({
            where: { id },
            include: { inventoryItem: true, order: true, customer: true }
        });

        return {
            stock: StockReservationPersistenceMapper(deleted as any),
            message: 'Reservation deleted successfully'
        };
    }
    
}