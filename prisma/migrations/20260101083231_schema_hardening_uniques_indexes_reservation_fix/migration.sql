/*
  Warnings:

  - You are about to drop the `_CustomerToStockReservation` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[productId,warehouseId]` on the table `InventoryItem` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[sku]` on the table `Product` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `customerId` to the `StockReservation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `StockReservation` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "StockReservation" DROP CONSTRAINT "StockReservation_orderId_fkey";

-- DropForeignKey
ALTER TABLE "_CustomerToStockReservation" DROP CONSTRAINT "_CustomerToStockReservation_A_fkey";

-- DropForeignKey
ALTER TABLE "_CustomerToStockReservation" DROP CONSTRAINT "_CustomerToStockReservation_B_fkey";

-- AlterTable
ALTER TABLE "StockReservation" ADD COLUMN     "customerId" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropTable
DROP TABLE "_CustomerToStockReservation";

-- CreateIndex
CREATE INDEX "Customer_phone_idx" ON "Customer"("phone");

-- CreateIndex
CREATE INDEX "InventoryItem_productId_idx" ON "InventoryItem"("productId");

-- CreateIndex
CREATE INDEX "InventoryItem_warehouseId_idx" ON "InventoryItem"("warehouseId");

-- CreateIndex
CREATE UNIQUE INDEX "InventoryItem_productId_warehouseId_key" ON "InventoryItem"("productId", "warehouseId");

-- CreateIndex
CREATE INDEX "InventoryOrder_customerId_idx" ON "InventoryOrder"("customerId");

-- CreateIndex
CREATE INDEX "InventoryOrder_status_idx" ON "InventoryOrder"("status");

-- CreateIndex
CREATE UNIQUE INDEX "Product_sku_key" ON "Product"("sku");

-- CreateIndex
CREATE INDEX "StockMovement_inventoryItemId_idx" ON "StockMovement"("inventoryItemId");

-- CreateIndex
CREATE INDEX "StockReservation_inventoryItemId_idx" ON "StockReservation"("inventoryItemId");

-- CreateIndex
CREATE INDEX "StockReservation_customerId_idx" ON "StockReservation"("customerId");

-- AddForeignKey
ALTER TABLE "StockReservation" ADD CONSTRAINT "StockReservation_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "InventoryOrder"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StockReservation" ADD CONSTRAINT "StockReservation_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
