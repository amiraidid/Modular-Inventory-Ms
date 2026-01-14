import { StockMovements } from "./stockMovement.type";

export interface IStockMovementRepository {
    CreateStock(stock: StockMovements): Promise<StockMovements>;
    FindById(id: string): Promise<StockMovements>;
    FetchStockMovement(page: number, limit: number): Promise<StockMovements[]>;
    UpdateStock(id: string, stock: StockMovements): Promise<StockMovements>;
    RemoveStock(id: string): Promise<{stock: StockMovements, message: string}>;
}