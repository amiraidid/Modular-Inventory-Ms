import { NotificationSeverity } from "../../shared/enums/notification-severity.enum"
import { NotificationType } from "../../shared/enums/notification-type.enum"
import { NotificationChannel } from "../../shared/enums/notification-channel.enum"
import { NotificationStatus } from "../../shared/enums/notification-status.enum"

export interface Notification {
  id?: string;
  type: NotificationType;
  severity: NotificationSeverity;
  channel: NotificationChannel;
  status: NotificationStatus;
  
  title: string;
  message: string;
  
  recipientUserId?: string | undefined;
  recipient?: Recipient | undefined;
  
  sentAt?: Date | undefined;
  readAt?: Date | undefined;

  // Optional key used to deduplicate notifications produced from identical events
  dedupeKey?: string | undefined;

  createdAt?: Date | undefined;
  updatedAt?: Date | undefined;

}

interface Recipient {
    name: string;
    email: string;
}