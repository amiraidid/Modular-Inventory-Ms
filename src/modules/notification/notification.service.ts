import { NotificationType } from "../../shared/enums/notification-type.enum";
import { BadRequestError, NotFoundError } from "../../shared/errors";
import { NotificationStatus } from "../../shared/enums/notification-status.enum";
import { INotificationRepository } from "./notification.repository";
import { Notification } from "./notification.type";
import { CreateNotificationDto, notificationSchema } from "./notification.validation";
import { v4 as uuid } from "uuid";
import { NotificationSeverity } from "../../shared/enums/notification-severity.enum";
import { NotificationChannel } from "../../shared/enums/notification-channel.enum";

export class NotificationService {
    constructor (private readonly notificationRepo: INotificationRepository) {}

    async create(dto: CreateNotificationDto): Promise<Notification> {
        const parsed = notificationSchema.safeParse(dto);
        if (!parsed.success) {
            const message = parsed.error.issues.map(i => i.message).join(", ");
            throw new BadRequestError(message || "Invalid notification payload");
        }

        const toCreate: Notification = {
            id: uuid(),
            type: parsed.data.type as NotificationType,
            severity: parsed.data.severity as NotificationSeverity,
            channel: parsed.data.channel as NotificationChannel,
            status: parsed.data.status as NotificationStatus,
            title: parsed.data.title,
            message: parsed.data.message,
            recipientUserId: parsed.data.recipientUserId ?? '',
            sentAt: parsed.data.sentAt,
            createdAt: new Date(),
        };

        const created = await this.notificationRepo.Create(toCreate);
        if (!created) {
            throw new BadRequestError("Failed to create notification");
        }
        return created;
    }
    async findById(id: string): Promise<Notification> {
        const notification = await this.notificationRepo.FindById(id);
        if (!notification) {
            throw new NotFoundError(`Notification not found for id: ${id}`);
        }
        return notification;
    }
    async fetch(page: number, limit: number): Promise<Notification[]> {
        const p = Math.max(1, Math.floor(page || 1));
        const l = Math.max(1, Math.floor(limit || 10));

        const notifications = await this.notificationRepo.Fetch(String(p), String(l));
        return notifications ?? [];
    }

    async update(id: string, dto: Partial<CreateNotificationDto>): Promise<Notification> {
        const existing = await this.notificationRepo.FindById(id);
        if (!existing) {
            throw new NotFoundError(`Notification not found for id: ${id}`);
        }

        if (!dto || Object.keys(dto).length === 0) {
            return existing;
        }

        const parsed = notificationSchema.partial().safeParse(dto);
        if (!parsed.success) {
            const message = parsed.error.issues.map(i => i.message).join(", ");
            throw new BadRequestError(message || "Invalid notification payload");
        }
        const data = parsed.data;

        const updated: Notification = {
            ...existing,
            type: data.type !== undefined ? (data.type as NotificationType) : existing.type,
            severity: data.severity !== undefined ? (data.severity as NotificationSeverity) : existing.severity,
            channel: data.channel !== undefined ? (data.channel as NotificationChannel) : existing.channel,
            status: data.status !== undefined ? (data.status as NotificationStatus) : existing.status,
            title: data.title ?? existing.title,
            message: data.message ?? existing.message,
            recipientUserId: data.recipientUserId ?? existing.recipientUserId,
            sentAt: data.sentAt ?? existing.sentAt,
            readAt: data.status === NotificationStatus.READ ? (existing.readAt ?? new Date()) : existing.readAt,
        };

        const ntf = await this.notificationRepo.Update(existing.id!, updated)
        return ntf;
    }

    async remove(id: string): Promise<string> {
        const existing = await this.notificationRepo.FindById(id);
        if (!existing) {
            throw new NotFoundError(`Notification not found for id: ${id}`);
        }
        const message = await this.notificationRepo.Remove(id);
        return message ?? `Notification ${id} removed`;
    }
    async isRead(id: string): Promise<Notification> {
        const existing = await this.notificationRepo.FindById(id);
        if (!existing) {
            throw new NotFoundError(`Notification not found for id: ${id}`);
        }
        if (existing.status === NotificationStatus.READ && existing.readAt) {
            return existing;
        }
        const updated: Notification = {
            ...existing,
            status: NotificationStatus.READ,
            readAt: new Date(),
        };
        const ntf = await this.notificationRepo.Update(existing.id!, updated);
        return ntf;
    }
}