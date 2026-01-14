import { WarehouseService } from "./warehouse.service";
import { Request, Response } from "express";

export class WarehouseController {
    constructor(private readonly warehouseService: WarehouseService) {}

    findWarehouse = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        const warehouse = await this.warehouseService.find(id);
        res.status(200).json({ message: 'Successfully Fetched', warehouse })
    }

    createWarehouse = async(req: Request, res: Response) => {
        const { code, name, location } = req.body;
        if (!code || !name || !location) {
            return res.status(400).json({ message: 'Fill all required fields' })
        }

        const warehouse = await this.warehouseService.create(req.body)
        res.status(201).json({ message: 'You have successfully created a warehouse', warehouse })
    }

    findAll = async(req: Request, res: Response) => {
        const toStr = (v: unknown): string | undefined => {
            if (typeof v === 'string') return v;
            if (Array.isArray(v) && v.length > 0 && typeof v[0] === 'string') return v[0];
            return undefined;
        }

        const page = toStr(req.query.page) || '1';
        const limit = toStr(req.query.limit) || '10';

        const warehouses = await this.warehouseService.fetch(page, limit)
        res.status(200).json({ message: 'Successfully fetched Warehouses', warehouses })
    }

    updateWarehouse = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        const warehouse = await this.warehouseService.update(id, req.body);
        res.status(200).json({ message: 'Successfully updated', warehouse })
    }

    removeWarehouse = async(req: Request, res: Response) => {
        const { id } = req.params;
        if (!id) return res.status(400).json({ message: 'Missing id parameter' });

        await this.warehouseService.remove(id);
        res.status(200).json({ message: `${id} is successfully been removed` })
    }
}