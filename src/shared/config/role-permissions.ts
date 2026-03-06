import { Role } from "../enums/user.enum";
import { Permission } from "../enums/permission.enum";

export const ROLE_DEFAULT_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.ADMIN]: Object.values(Permission),

  [Role.MANAGER]: [
    Permission.SUPPLIER_CREATE,
    Permission.SUPPLIER_UPDATE,
    Permission.SUPPLIER_DELETE,

    Permission.PRODUCT_CREATE,
    Permission.PRODUCT_UPDATE,
    Permission.PRODUCT_DELETE,
    Permission.PRODUCT_ASSIGN,

    Permission.INVENTORY_ITEM_CREATE,
    Permission.INVENTORY_ITEM_UPDATE,
    Permission.INVENTORY_ITEM_DELETE,

    Permission.INVENTORY_ORDER_CREATE,
    Permission.INVENTORY_ORDER_UPDATE,
    Permission.INVENTORY_ORDER_DELETE,

    Permission.PURCHASE_ORDER_CREATE,
    Permission.PURCHASE_ORDER_RECEIVE,
    Permission.PURCHASE_ORDER_UPDATE,
    Permission.PURCHASE_ORDER_DELETE,

    Permission.STOCK_MOVEMENT_CREATE,
    Permission.STOCK_MOVEMENT_UPDATE,
    Permission.STOCK_MOVEMENT_DELETE,

    Permission.STOCK_RESERVATION_CREATE,
    Permission.STOCK_RESERVATION_UPDATE,
    Permission.STOCK_RESERVATION_DELETE,

    Permission.PAYMENT_CREATE,
    Permission.PAYMENT_UPDATE,
    Permission.PAYMENT_DELETE,

    Permission.WAREHOUSE_CREATE,
    Permission.WAREHOUSE_UPDATE,
    Permission.WAREHOUSE_DELETE,
  ],

  [Role.CLERK]: [
    Permission.INVENTORY_ORDER_CREATE,
    Permission.INVENTORY_ORDER_UPDATE,

    Permission.STOCK_RESERVATION_CREATE,

    Permission.PAYMENT_CREATE,
  ],
};
