import { Request, Response, NextFunction } from "express";
import { PurchaseOrderService } from "./purchaseOrder.service";

export class PurchaseOrderController {
  constructor(private readonly service: PurchaseOrderService) {}

  createPO = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const po = await this.service.create(req.body);
      res.status(201).json({ message: "Purchase Order created successfully", data: po });
    } catch (error) {
      next(error);
    }
  };

  getPO = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: "Missing id parameter" });
      const po = await this.service.findById(id);
      res.status(200).json({ message: "Purchase Order fetched successfully", data: po });
    } catch (error) {
      next(error);
    }
  };

  getPOs = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;
      const pos = await this.service.fetch(page, limit);
      res.status(200).json({ message: "Purchase Orders fetched successfully", data: pos, pagination: { page, limit } });
    } catch (error) {
      next(error);
    }
  };

  updatePO = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: "Missing id parameter" });
      const po = await this.service.update(id, req.body);
      res.status(200).json({ message: "Purchase Order updated successfully", data: po });
    } catch (error) {
      next(error);
    }
  };

  deletePO = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: "Missing id parameter" });
      const removedId = await this.service.remove(id);
      res.status(200).json({ message: `${removedId} is successfully been removed` });
    } catch (error) {
      next(error);
    }
  };

  receivePO = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      if (!id) return res.status(400).json({ message: "Missing id parameter" });
      const po = await this.service.receive(id, req.body);
      res.status(200).json({ message: "Purchase Order received successfully", data: po });
    } catch (error) {
      next(error);
    }
  };
}
