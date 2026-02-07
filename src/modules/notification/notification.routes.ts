import { Router } from 'express';
import { NotificationController } from './notification.controller';
import { authMiddleware } from '../../shared/middleware/authMiddleware';
import { requireRole } from '../../shared/middleware/roleMiddleware';

export const notificationRoutes = (controller: NotificationController) => {
	const router = Router();

	router.post('/', authMiddleware, requireRole('MANAGER','ADMIN'), controller.createNotification);
	router.get('/', authMiddleware, controller.getNotifications);
	router.get('/:id', authMiddleware, controller.getNotification);
	router.put('/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.updateNotification);
	router.patch('/:id/read', authMiddleware, controller.markAsRead);
	router.delete('/:id', authMiddleware, requireRole('MANAGER','ADMIN'), controller.deleteNotification);

	return router;
}

