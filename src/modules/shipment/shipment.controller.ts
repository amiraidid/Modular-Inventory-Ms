import { Request, Response } from "express";
import { ShipmentService } from "./shipment.service";

export class ShipmentController {
  constructor(private readonly service: ShipmentService) {}

  findShipment = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Missing id parameter" });

    const shipment = await this.service.findById(id);
    res.status(200).json({ message: "Successfully Fetched", shipment });
  };

  createShipment = async (req: Request, res: Response) => {
    const shipment = await this.service.create(req.body);
    res.status(201).json({ message: "Shipment created successfully", shipment });
  };

  findAll = async (req: Request, res: Response) => {
    const parseNumber = (v: unknown): number | undefined => {
      if (typeof v === "string") {
        const n = Number(v);
        return Number.isNaN(n) ? undefined : n;
      }
      if (Array.isArray(v) && v.length > 0 && typeof v[0] === "string") {
        const n = Number(v[0]);
        return Number.isNaN(n) ? undefined : n;
      }
      return undefined;
    };

    const pageNum = parseNumber(req.query.page) ?? 1;
    const limitNum = parseNumber(req.query.limit) ?? 10;

    const shipments = await this.service.fetchMany(pageNum, limitNum);
    res.status(200).json({ message: "Successfully fetched shipments", shipments });
  };

  updateShipment = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Missing id parameter" });

    const shipment = await this.service.update(id, req.body);
    res.status(200).json({ message: "Successfully updated", shipment });
  };

  removeShipment = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Missing id parameter" });

    await this.service.remove(id);
    res.status(200).json({ message: `${id} is successfully been removed` });
  };
}
