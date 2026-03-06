import { Router } from 'express';
import { NotificationController } from './notification.controller';
import { authMiddleware } from '../../shared/middleware/authMiddleware';
import { requireRole } from '../../shared/middleware/roleMiddleware';
import { Role } from '../../shared/enums/user.enum';

export const notificationRoutes = (controller: NotificationController) => {
	const router = Router();

	router.post('/', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), controller.createNotification);
	router.get('/', authMiddleware, controller.getNotifications);
	router.get('/:id', authMiddleware, controller.getNotification);
	router.patch('/:id/read', authMiddleware, controller.markAsRead);
	router.put('/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), controller.updateNotification);
	router.delete('/:id', authMiddleware, requireRole(Role.MANAGER, Role.ADMIN), controller.deleteNotification);

	return router;
}

