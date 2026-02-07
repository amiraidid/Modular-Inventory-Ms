import { Request, Response, NextFunction } from 'express';
import { NotificationService } from './notification.service';

export class NotificationController {
	constructor(private readonly service: NotificationService) {}

	createNotification = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const n = await this.service.create(req.body);
			res.status(201).json({ message: 'Notification created successfully', data: n });
		} catch (error) {
			next(error);
		}
	};

	getNotification = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
		try {
			const { id } = req.params;
			if (!id) return res.status(400).json({ message: 'Missing id parameter' });
			const n = await this.service.findById(id);
			res.status(200).json({ message: 'Notification fetched successfully', data: n });
		} catch (error) {
			next(error);
		}
	};

	getNotifications = async (req: Request, res: Response, next: NextFunction) => {
		try {
			const page = Number(req.query.page) || 1;
			const limit = Number(req.query.limit) || 10;
			const items = await this.service.fetch(page, limit);
			res.status(200).json({ message: 'Notifications fetched successfully', data: items, pagination: { page, limit } });
		} catch (error) {
			next(error);
		}
	};

	updateNotification = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
		try {
			const { id } = req.params;
			if (!id) return res.status(400).json({ message: 'Missing id parameter' });
			const n = await this.service.update(id, req.body);
			res.status(200).json({ message: 'Notification updated successfully', data: n });
		} catch (error) {
			next(error);
		}
	};

	markAsRead = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
		try {
			const { id } = req.params;
			if (!id) return res.status(400).json({ message: 'Missing id parameter' });
			const n = await this.service.isRead(id);
			res.status(200).json({ message: 'Notification marked as read', data: n });
		} catch (error) {
			next(error);
		}
	};

	deleteNotification = async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
		try {
			const { id } = req.params;
			if (!id) return res.status(400).json({ message: 'Missing id parameter' });
			const removedId = await this.service.remove(id);
			res.status(200).json({ message: `${removedId} is successfully been removed` });
		} catch (error) {
			next(error);
		}
	};
}

 