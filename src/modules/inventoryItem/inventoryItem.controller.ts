import { inventoryItemService } from "./inventoryItem.service";
import { Request, Response } from "express";

export class InventoryItemController {
    constructor (private readonly inventoryService: inventoryItemService) {}

    findInventory = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        const item = await this.inventoryService.findbyId(id);
        res.status(200).json({ message: 'Successfully Fetched', item })
    }

    createInventory = async(req: Request, res: Response) => {
        const { quantity, reservedQty, productId, warehouseId } = req.body;
        if (quantity == null || reservedQty == null || !productId || !warehouseId) {
            return res.status(400).json({ message: 'Fill all required fields' })
        }

        const item = await this.inventoryService.create(req.body)
        res.status(201).json({ message: 'You have successfully created an inventory item', item })
    }

    findAll = async(req: Request, res: Response) => {
        const pageNum = Number(req.query.page) ?? 1;
        const limitNum = Number(req.query.limit) ?? 10;

        const items = await this.inventoryService.fetchMany(pageNum, limitNum)
        res.status(200).json({ message: 'Successfully fetched inventory items', items })
    }

    updateInventory = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        const item = await this.inventoryService.update(id, req.body);
        res.status(200).json({ message: 'Successfully updated', item })
    }

    removeInventory = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        await this.inventoryService.remove(id);
        res.status(200).json({ message: `${id} is successfully been removed` })
    }
}