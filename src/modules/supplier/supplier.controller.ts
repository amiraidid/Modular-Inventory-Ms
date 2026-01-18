import { Request, Response, NextFunction } from "express";
import { SupplierService } from "./supplier.service";

export class SupplierController {
    constructor(private readonly supplierService: SupplierService) {}

    createSupplier = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const supplier = await this.supplierService.create(req.body);
            res.status(201).json({
                message: "Supplier created successfully",
                data: supplier
            });
        } catch (error) {
            next(error);
        }
    }

    getSupplier = async (req: Request, res: Response, next: NextFunction) => {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ message: 'Missing id parameter' });
        }
        
        try {
            const supplier = await this.supplierService.findbyId(id);
            res.status(200).json({
                message: "Supplier fetched successfully",
                data: supplier
            });
        } catch (error) {
            next(error);
        }
    }

    getSuppliers = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 10;
            const suppliers = await this.supplierService.fetch(page, limit);
            res.status(200).json({
                message: "Suppliers fetched successfully",
                data: suppliers,
                pagination: { page, limit }
            });
        } catch (error) {
            next(error);
        }
    }

    updateSupplier = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const supplier = await this.supplierService.update(id, req.body);
            res.status(200).json({
                message: "Supplier updated successfully",
                data: supplier
            });
        } catch (error) {
            next(error);
        }
    }

    deleteSupplier = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const message = await this.supplierService.remove(id);
            res.status(200).json({
                message
            });
        } catch (error) {
            next(error);
        }
    }
}