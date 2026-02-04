/*
  Warnings:

  - The values [PENDING] on the enum `NotificationStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `body` on the `Notification` table. All the data in the column will be lost.
  - You are about to drop the column `userId` on the `Notification` table. All the data in the column will be lost.
  - Added the required column `message` to the `Notification` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "NotificationSeverity" AS ENUM ('INFO', 'WARNING', 'CRITICAL');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('STOCK_LOW', 'INVENTORY_ORDER_STATUS_UPDATED', 'RESERVATION_EXPIRING', 'PAYMENT_RECEIVED', 'SHIPMENT_STATUS_UPDATED', 'GENERAL');

-- AlterEnum
BEGIN;
CREATE TYPE "NotificationStatus_new" AS ENUM ('QUEUED', 'SENT', 'FAILED', 'READ');
ALTER TABLE "public"."Notification" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Notification" ALTER COLUMN "status" TYPE "NotificationStatus_new" USING ("status"::text::"NotificationStatus_new");
ALTER TYPE "NotificationStatus" RENAME TO "NotificationStatus_old";
ALTER TYPE "NotificationStatus_new" RENAME TO "NotificationStatus";
DROP TYPE "public"."NotificationStatus_old";
ALTER TABLE "Notification" ALTER COLUMN "status" SET DEFAULT 'QUEUED';
COMMIT;

-- DropForeignKey
ALTER TABLE "Notification" DROP CONSTRAINT "Notification_userId_fkey";

-- DropIndex
DROP INDEX "Notification_userId_status_channel_idx";

-- AlterTable
ALTER TABLE "Notification" DROP COLUMN "body",
DROP COLUMN "userId",
ADD COLUMN     "dedupeKey" TEXT,
ADD COLUMN     "message" TEXT NOT NULL,
ADD COLUMN     "recipientUserId" TEXT,
ADD COLUMN     "severity" "NotificationSeverity" NOT NULL DEFAULT 'INFO',
ADD COLUMN     "type" "NotificationType" NOT NULL DEFAULT 'GENERAL',
ALTER COLUMN "channel" SET DEFAULT 'IN_APP',
ALTER COLUMN "status" SET DEFAULT 'QUEUED';

-- CreateIndex
CREATE INDEX "Notification_recipientUserId_status_idx" ON "Notification"("recipientUserId", "status");

-- CreateIndex
CREATE INDEX "Notification_channel_status_createdAt_idx" ON "Notification"("channel", "status", "createdAt");

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_recipientUserId_fkey" FOREIGN KEY ("recipientUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
