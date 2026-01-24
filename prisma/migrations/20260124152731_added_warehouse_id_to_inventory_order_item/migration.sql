/*
  Warnings:

  - Added the required column `warehouseId` to the `InventoryOrderItem` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "InventoryOrderItem" ADD COLUMN     "warehouseId" TEXT NOT NULL;
