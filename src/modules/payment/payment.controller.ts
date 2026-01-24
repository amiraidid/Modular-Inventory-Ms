import { Request, Response } from "express";
import { PaymentService } from "./payment.service";

export class PaymentController {
  constructor(private readonly service: PaymentService) {}

  findPayment = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Missing id parameter" });

    const payment = await this.service.findById(id);
    res.status(200).json({ message: "Successfully Fetched", payment });
  };

  createPayment = async (req: Request, res: Response) => {
    const payment = await this.service.create(req.body);
    res.status(201).json({ message: "Payment created successfully", payment });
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

    const payments = await this.service.fetchMany(pageNum, limitNum);
    res.status(200).json({ message: "Successfully fetched payments", payments });
  };

  updatePayment = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Missing id parameter" });

    const payment = await this.service.update(id, req.body);
    res.status(200).json({ message: "Successfully updated", payment });
  };

  removePayment = async (req: Request, res: Response) => {
    const { id } = req.params;
    if (!id) return res.status(400).json({ message: "Missing id parameter" });

    await this.service.remove(id);
    res.status(200).json({ message: `${id} is successfully been removed` });
  };
}
