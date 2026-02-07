import { prisma } from '../prisma';
import { INotificationRepository } from '../../../modules/notification/notification.repository';
import { Notification } from '../../../modules/notification/notification.type';
import { BadRequestError, NotFoundError } from '../../errors';
import { NotificationPersistenceMapper } from '../mappers/notification.mapper';

export class NotificationRepositoryPrisma implements INotificationRepository {
  async Create(notification: Notification): Promise<Notification> {
    const created = await prisma.notification.create({
      data: {
        type: notification.type as any,
        severity: notification.severity as any,
        channel: notification.channel as any,
        status: notification.status as any,
        title: notification.title,
        message: notification.message,
        metadata: (notification as any).metadata ?? undefined,
        recipientUserId: notification.recipientUserId ?? null,
        sentAt: notification.sentAt ?? null,
        readAt: notification.readAt ?? null,
        dedupeKey: notification.dedupeKey ?? null,
      },
      include: { recipient: true },
    });
    if (!created) throw new BadRequestError('Failed to create notification');
    return NotificationPersistenceMapper(created as any);
  }

  async Update(id: string, notification: Notification): Promise<Notification> {
    const existing = await prisma.notification.findUnique({ where: { id } });
    if (!existing) throw new NotFoundError(`Not Found any notification with this ${id}`);
    const updated = await prisma.notification.update({
      where: { id },
      data: {
        type: (notification.type as any) ?? existing.type,
        severity: (notification.severity as any) ?? existing.severity,
        channel: (notification.channel as any) ?? existing.channel,
        status: (notification.status as any) ?? existing.status,
        title: notification.title ?? existing.title,
        message: notification.message ?? existing.message,
        metadata: (notification as any).metadata ?? existing.metadata,
        recipientUserId: notification.recipientUserId ?? existing.recipientUserId,
        sentAt: notification.sentAt ?? existing.sentAt,
        readAt: notification.readAt ?? existing.readAt,
        dedupeKey: notification.dedupeKey ?? existing.dedupeKey,
      },
      include: { recipient: true },
    });
    return NotificationPersistenceMapper(updated as any);
  }

  async FindById(id: string): Promise<Notification> {
    const found = await prisma.notification.findUnique({ where: { id }, include: { recipient: true } });
    if (!found) throw new NotFoundError(`Not Found any notification with this ${id}`);
    return NotificationPersistenceMapper(found as any);
  }

  async Fetch(page: string, limit: string): Promise<Notification[]> {
    const take = Math.max(1, Number(limit) || 10);
    const p = Math.max(1, Number(page) || 1);
    const skip = Math.max(0, (p - 1) * take);
    const items = await prisma.notification.findMany({
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: { recipient: true },
    });
    return items.map((n) => NotificationPersistenceMapper(n as any));
  }

  async Remove(id: string): Promise<string> {
    const existing = await prisma.notification.findUnique({ where: { id } });
    if (!existing) throw new NotFoundError(`Not Found any notification with this ${id}`);
    await prisma.notification.delete({ where: { id } });
    return `Successfully Removed`;
  }
}
