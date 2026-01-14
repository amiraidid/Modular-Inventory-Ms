import { StockMovementsService } from "./stockMovement.service";
import { Request, Response } from "express";

export class StockMovementsController {
    constructor (private readonly stockService: StockMovementsService) {}

    findStock = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        const stock = await this.stockService.findById(id);
        res.status(200).json({ message: 'Successfully Fetched', stock })
    }

    createStock = async(req: Request, res: Response) => {
        const { inventoryItemId, type, quantity, reason } = req.body;
        if (!inventoryItemId || !type || quantity == null || reason == null) {
            return res.status(400).json({ message: 'Fill all required fields' })
        }

        const stock = await this.stockService.create(req.body)
        res.status(201).json({ message: 'You have successfully created a stock movement', stock })
    }

    findAll = async(req: Request, res: Response) => {
        const pageNum = Number(req.query.page) ?? 1;
        const limitNum = Number(req.query.limit) ?? 10;

        const stocks = await this.stockService.fetchMany(pageNum, limitNum)
        res.status(200).json({ message: 'Successfully fetched stock movements', stocks })
    }

    updateStock = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        const stock = await this.stockService.update(id, req.body);
        res.status(200).json({ message: 'Successfully updated', stock })
    }

    removeStock = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        await this.stockService.remove(id);
        res.status(200).json({ message: `${id} is successfully been removed` })
    }
}