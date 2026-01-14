-- Enable CITEXT extension for case-insensitive text
CREATE EXTENSION IF NOT EXISTS citext;

-- DropIndex
DROP INDEX "StockMovement_inventoryItemId_idx";

-- AlterTable
ALTER TABLE "Customer" ALTER COLUMN "email" SET DATA TYPE CITEXT;

-- AlterTable
ALTER TABLE "InventoryOrder" ALTER COLUMN "externalRef" DROP NOT NULL;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "email" SET DATA TYPE CITEXT;

-- CreateIndex
CREATE INDEX "Product_categoryId_idx" ON "Product"("categoryId");

-- CreateIndex
CREATE INDEX "StockMovement_inventoryItemId_createdAt_idx" ON "StockMovement"("inventoryItemId", "createdAt");

-- CreateIndex
CREATE INDEX "StockReservation_orderId_expiresAt_idx" ON "StockReservation"("orderId", "expiresAt");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");
