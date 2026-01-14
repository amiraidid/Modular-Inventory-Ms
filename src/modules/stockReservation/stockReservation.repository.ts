import { StockReservation } from "./stockReservation.type";

export interface IStockReservationRepository {
	CreateReservation(reservation: StockReservation): Promise<StockReservation>;
	FindById(id: string): Promise<StockReservation>;
	FetchReservations(page: number, limit: number): Promise<StockReservation[]>;
	UpdateReservation(id: string, reservation: StockReservation): Promise<StockReservation>;
	RemoveReservation(id: string): Promise<{stock: StockReservation, message: string}>;
}
