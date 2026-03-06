export enum Permission {
  USER_VIEW = "user:view",
  USER_CREATE = "user:create",
  USER_UPDATE = "user:update",
  USER_DELETE = "user:delete",

  PRODUCT_VIEW = "product:view",
  PRODUCT_CREATE = "product:create",
  PRODUCT_UPDATE = "product:update",
  PRODUCT_DELETE = "product:delete",
  PRODUCT_ASSIGN = "product:assign",

  CATEGORY_VIEW = "category:view",
  CATEGORY_CREATE = "category:create",
  CATEGORY_UPDATE = "category:update",
  CATEGORY_DELETE = "category:delete",

  CUSTOMER_VIEW = "customer:view",
  CUSTOMER_CREATE = "customer:create",
  CUSTOMER_UPDATE = "customer:update",
  CUSTOMER_DELETE = "customer:delete",

  SUPPLIER_VIEW = "supplier:view",
  SUPPLIER_CREATE = "supplier:create",
  SUPPLIER_UPDATE = "supplier:update",
  SUPPLIER_DELETE = "supplier:delete",

  WAREHOUSE_VIEW = "warehouse:view",
  WAREHOUSE_CREATE = "warehouse:create",
  WAREHOUSE_UPDATE = "warehouse:update",
  WAREHOUSE_DELETE = "warehouse:delete",

  INVENTORY_ITEM_VIEW = "inventoryItem:view",
  INVENTORY_ITEM_CREATE = "inventoryItem:create",
  INVENTORY_ITEM_UPDATE = "inventoryItem:update",
  INVENTORY_ITEM_DELETE = "inventoryItem:delete",

  INVENTORY_ORDER_VIEW = "inventoryOrder:view",
  INVENTORY_ORDER_CREATE = "inventoryOrder:create",
  INVENTORY_ORDER_UPDATE = "inventoryOrder:update",
  INVENTORY_ORDER_DELETE = "inventoryOrder:delete",

  PURCHASE_ORDER_VIEW = "purchaseOrder:view",
  PURCHASE_ORDER_CREATE = "purchaseOrder:create",
  PURCHASE_ORDER_RECEIVE = "purchaseOrder:receive",
  PURCHASE_ORDER_UPDATE = "purchaseOrder:update",
  PURCHASE_ORDER_DELETE = "purchaseOrder:delete",

  STOCK_MOVEMENT_VIEW = "stockMovement:view",
  STOCK_MOVEMENT_CREATE = "stockMovement:create",
  STOCK_MOVEMENT_UPDATE = "stockMovement:update",
  STOCK_MOVEMENT_DELETE = "stockMovement:delete",

  STOCK_RESERVATION_VIEW = "stockReservation:view",
  STOCK_RESERVATION_CREATE = "stockReservation:create",
  STOCK_RESERVATION_UPDATE = "stockReservation:update",
  STOCK_RESERVATION_DELETE = "stockReservation:delete",

  SHIPMENT_VIEW = "shipment:view",
  SHIPMENT_CREATE = "shipment:create",
  SHIPMENT_UPDATE = "shipment:update",
  SHIPMENT_DELETE = "shipment:delete",

  PAYMENT_VIEW = "payment:view",
  PAYMENT_CREATE = "payment:create",
  PAYMENT_UPDATE = "payment:update",
  PAYMENT_DELETE = "payment:delete",
}
