import { inventoryItem } from "./inventoryItem.type";

export interface IInventoryItemRepository {
    CreateInventoryItem(item: inventoryItem): Promise<inventoryItem>;
    FindById(id: string): Promise<inventoryItem>;
    FetchInventories(page: number, limit: number): Promise<inventoryItem[]>;
    UpdateInventory(id: string, item: inventoryItem): Promise<inventoryItem>;
    RemoveInventory(id: string): Promise<string>;
}