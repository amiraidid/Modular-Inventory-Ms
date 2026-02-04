import { Notification } from "./notification.type";

export interface NotificationRepository {
    Create(notification: Notification): Promise<Notification>;
    Update(id: string, notification: Notification): Promise<Notification>;
    FindById(id: string): Promise<Notification>;
    Fetch(page: string, limit: string): Promise<Notification[]>;
    Remove(id: string): Promise<string>;
}