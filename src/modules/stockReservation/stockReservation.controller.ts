import { StockReservationService } from "./stockReservation.service";
import { Request, Response } from "express";

export class StockReservationController {
	constructor(private readonly reservationService: StockReservationService) {}

	findReservation = async (req: Request, res: Response) => {
		const { id } = req.params;
		if (!id) return res.status(400).json({ message: "Missing id parameter" });

		const reservation = await this.reservationService.findById(id);
		res.status(200).json({ message: "Successfully Fetched", reservation });
	};

	createReservation = async (req: Request, res: Response) => {
		const { inventoryItemId, orderId, customerId, quantity, expiresAt } = req.body;
		if (!inventoryItemId || !orderId || !customerId || quantity == null || !expiresAt) {
			return res.status(400).json({ message: "Fill all required fields" });
		}

		const reservation = await this.reservationService.create(req.body);
		res.status(201).json({ message: "You have successfully created a reservation", reservation });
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

		const reservations = await this.reservationService.fetchMany(pageNum, limitNum);
		res.status(200).json({ message: "Successfully fetched reservations", reservations });
	};

	updateReservation = async (req: Request, res: Response) => {
		const { id } = req.params;
		if (!id) return res.status(400).json({ message: "Missing id parameter" });

		const reservation = await this.reservationService.update(id, req.body);
		res.status(200).json({ message: "Successfully updated", reservation });
	};

	removeReservation = async (req: Request, res: Response) => {
		const { id } = req.params;
		if (!id) return res.status(400).json({ message: "Missing id parameter" });

		await this.reservationService.remove(id);
		res.status(200).json({ message: `${id} is successfully been removed` });
	};
}
