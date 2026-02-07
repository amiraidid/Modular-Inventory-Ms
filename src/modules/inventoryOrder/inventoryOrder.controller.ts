import { InventoryOrderService } from "./inventoryOrder.service";
import { Request, Response } from "express";

export class InventoryOrderController {
	constructor(private readonly orderService: InventoryOrderService) {}

	findOrder = async (req: Request, res: Response) => {
		const { id } = req.params;
		if (!id) return res.status(400).json({ message: "Missing id parameter" });

		const order = await this.orderService.findById(id);
		res.status(200).json({ message: "Successfully Fetched", order });
	};

	createOrder = async (req: Request, res: Response) => {
		const { customerId } = req.body;
		if (!customerId) {
			return res.status(400).json({ message: "Fill all required fields" });
		}

		const initiatorUserId = req.user?.sub;
		const order = await this.orderService.create(req.body, initiatorUserId);
		res.status(201).json({ message: "You have successfully created an order", order });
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

		const orders = await this.orderService.fetchMany(pageNum, limitNum);
		res.status(200).json({ message: "Successfully fetched orders", orders });
	};

	updateOrder = async (req: Request, res: Response) => {
		const { id } = req.params;
		if (!id) return res.status(400).json({ message: "Missing id parameter" });

		const order = await this.orderService.update(id, req.body);
		res.status(200).json({ message: "Successfully updated", order });
	};

	removeOrder = async (req: Request, res: Response) => {
		const { id } = req.params;
		if (!id) return res.status(400).json({ message: "Missing id parameter" });

		await this.orderService.remove(id);
		res.status(200).json({ message: `${id} is successfully been removed` });
	};
}
