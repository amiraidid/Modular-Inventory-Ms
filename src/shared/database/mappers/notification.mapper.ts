import { Notification } from '../../../modules/notification/notification.type';
import { NotificationChannel } from '../../enums/notification-channel.enum';
import { NotificationSeverity } from '../../enums/notification-severity.enum';
import { NotificationStatus } from '../../enums/notification-status.enum';
import { NotificationType } from '../../enums/notification-type.enum';

type Raw = {
  id: string;
  type: NotificationType;
  severity: NotificationSeverity;
  channel: NotificationChannel;
  status: NotificationStatus;
  title: string;
  message: string;
  metadata: any | null;
  recipientUserId: string | null;
  recipient?: any;
  sentAt: Date | null;
  readAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
  dedupeKey: string | null;
};

export function NotificationPersistenceMapper(raw: Raw): Notification {
  return {
    id: raw.id,
    type: raw.type,
    severity: raw.severity,
    channel: raw.channel,
    status: raw.status,
    title: raw.title,
    message: raw.message,
    recipientUserId: raw.recipientUserId ?? undefined,
    recipient: raw.recipient ?? undefined,
    sentAt: raw.sentAt ?? undefined,
    readAt: raw.readAt ?? undefined,
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    dedupeKey: raw.dedupeKey ?? undefined,
  };
}
