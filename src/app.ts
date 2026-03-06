import express from "express";
import type { Application } from "express";
import dotenv from 'dotenv'
import cors from "cors";
import rateLimit from "express-rate-limit";
import hpp from "hpp";
import helmet from "helmet";
import { AuthService } from "./modules/auth/auth.service";
import { AuthRepositoryPrisma } from "./shared/database/repositories/auth.repository.prisma";
import { AuthController } from "./modules/auth/auth.controller";
import { authRoutes } from "./modules/auth/auth.routes";
import { CustomerService } from "./modules/customers/customers.service";
import { CustomerRepositoryPrisma } from "./shared/database/repositories/customer.repository.prisma";
import { CustomerController } from "./modules/customers/customers.controller";
import { customerRoutes } from "./modules/customers/customers.routes";
import { errorMiddleware } from "./shared/middleware/errorHandler";
import { ProductService } from "./modules/products/product.service";
import { ProductRepositoryPrisma } from "./shared/database/repositories/product.repository.prisma";
import { ProductController } from "./modules/products/product.controller";
import { productRoutes } from "./modules/products/product.routes";
import { CategoryService } from "./modules/category/category.service";
import { CategoryRepositoryPrisma } from "./shared/database/repositories/category.repository.prisma";
import { CategoryController } from "./modules/category/category.controller";
import { categoryRoutes } from "./modules/category/category.routes";
import { WarehouseService } from "./modules/warehouse/warehouse.service";
import { WarehouseRepositoryPrisma } from "./shared/database/repositories/warehouse.repository.prisma";
import { WarehouseController } from "./modules/warehouse/warehouse.controller";
import { warehouseRoutes } from "./modules/warehouse/warehouse.routes";
import { inventoryItemService } from "./modules/inventoryItem/inventoryItem.service";
import { InventoryItemRepositoryPrisma } from "./shared/database/repositories/inventory-item.repository.prisma";
import { InventoryItemController } from "./modules/inventoryItem/inventoryItem.controller";
import { inventoryItemRoutes } from "./modules/inventoryItem/inventoryItem.routes";
import { StockMovementsService } from "./modules/stockMovement/stockMovement.service";
import { StockMovementsRepositoryPrisma } from "./shared/database/repositories/stock-movement.repository.prisma";
import { StockMovementsController } from "./modules/stockMovement/stockMovement.controller";
import { stockMovementRoutes } from "./modules/stockMovement/stockMovement.routes";
import { StockReservationService } from "./modules/stockReservation/stockReservation.service";
import { StockReservationRepositoryPrisma } from "./shared/database/repositories/stock-reservation.repository.prisma";
import { InventoryOrderRepositoryPrisma } from "./shared/database/repositories/inventory-order.repository.prisma";
import { StockReservationController } from "./modules/stockReservation/stockReservation.controller";
import { stockReservationRoutes } from "./modules/stockReservation/stockReservation.routes";
import { InventoryOrderService } from "./modules/inventoryOrder/inventoryOrder.service";
import { InventoryOrderController } from "./modules/inventoryOrder/inventoryOrder.controller";
import { inventoryOrderRoutes } from "./modules/inventoryOrder/inventoryOrder.routes";
import { prisma } from "./shared/database/prisma";
import { requestLogger } from "./shared/middleware/request.logger";
import { SupplierService } from "./modules/supplier/supplier.service";
import { SupplierRepositoryPrisma } from "./shared/database/repositories/supplier.repository.prisma";
import { SupplierController } from "./modules/supplier/supplier.controller";
import { supplierRoutes } from "./modules/supplier/supplier.routes";
import { PurchaseOrderService } from "./modules/purchaseOrder/purchaseOrder.service";
import { PurchaseOrderController } from "./modules/purchaseOrder/purchaseOrder.controller";
import { purchaseOrderRoutes } from "./modules/purchaseOrder/purchaseOrder.routes";
import { PurchaseOrderRepositoryPrisma } from "./shared/database/repositories/purchase-order.repository.prisma";
import { NotificationService } from "./modules/notification/notification.service";
import { NotificationRepositoryPrisma } from "./shared/database/repositories/notification.repository.prisma";
import { NotificationController } from "./modules/notification/notification.controller";
import { notificationRoutes } from "./modules/notification/notification.routes";
import { ShipmentService } from "./modules/shipment/shipment.service";
import { ShipmentRepositoryPrisma } from "./shared/database/repositories/shipment.repository.prisma";
import { ShipmentController } from "./modules/shipment/shipment.controller";
import { shipmentRoutes } from "./modules/shipment/shipment.routes";
import { PaymentService } from "./modules/payment/payment.service";
import { PaymentRepositoryPrisma } from "./shared/database/repositories/payment.repository.prisma";
import { PaymentController } from "./modules/payment/payment.controller";
import { paymentRoutes } from "./modules/payment/payment.routes";

// Events removed; using inline notification in service


dotenv.config();
// Create express app
const app: Application = express();

// Middleware
// CORS restrictions: allow specific origins via CORS_ORIGIN (comma-separated)
const allowedOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, cb) => {
      // Allow tools without origin (curl/Postman) or explicit allowlist matches
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(helmet());
// Prevent HTTP Parameter Pollution and limit payload sizes
app.use(
  hpp({
    whitelist: ["ids", "tags"],
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));
// Optional: morgan for dev; requestLogger covers HTTP logs
// if (process.env.NODE_ENV !== "production") {
//   app.use(morgan("dev"));
// }

// Correlate requests early
app.use(requestLogger);

// Rate limiting: stricter for auth, general limiter for API
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
});

app.use("/api/v1/auth", authLimiter);
app.use("/api", apiLimiter);

// Register module routes
const authService = new AuthService(new AuthRepositoryPrisma);
const authControllers = new AuthController(authService);

const customerService = new CustomerService(new CustomerRepositoryPrisma);
const customerController = new CustomerController(customerService);

const categoryService = new CategoryService(new CategoryRepositoryPrisma);
const categoryController = new CategoryController(categoryService);

const productService = new ProductService(new ProductRepositoryPrisma, new CategoryRepositoryPrisma, new SupplierRepositoryPrisma);
const productController = new ProductController(productService);

const warehouseService = new WarehouseService(new WarehouseRepositoryPrisma);
const warehouseController = new WarehouseController(warehouseService);

const inventoryService = new inventoryItemService(new InventoryItemRepositoryPrisma, new ProductRepositoryPrisma, new WarehouseRepositoryPrisma);
const inventoryController = new InventoryItemController(inventoryService);

const stockService = new StockMovementsService(new StockMovementsRepositoryPrisma, new InventoryItemRepositoryPrisma);
const stockController = new StockMovementsController(stockService);

const reservationService = new StockReservationService(new StockReservationRepositoryPrisma, new CustomerRepositoryPrisma, new InventoryItemRepositoryPrisma, new InventoryOrderRepositoryPrisma);
const reservationController = new StockReservationController(reservationService);

const orderService = new InventoryOrderService(
  new InventoryOrderRepositoryPrisma,
  new CustomerRepositoryPrisma,
  new NotificationRepositoryPrisma,
);
const orderController = new InventoryOrderController(orderService)

const supplierService = new SupplierService(new SupplierRepositoryPrisma);
const supplierController = new SupplierController(supplierService);

const purchaseOrderService = new PurchaseOrderService(
  new PurchaseOrderRepositoryPrisma,
  new AuthRepositoryPrisma,
  new NotificationRepositoryPrisma,
);
const purchaseOrderController = new PurchaseOrderController(purchaseOrderService);

const shipmentService = new ShipmentService(new ShipmentRepositoryPrisma, new InventoryOrderRepositoryPrisma);
const shipmentController = new ShipmentController(shipmentService);

const paymentService = new PaymentService(
  new PaymentRepositoryPrisma, 
  new InventoryOrderRepositoryPrisma,
  new NotificationRepositoryPrisma,
  new AuthRepositoryPrisma,
);
const paymentController = new PaymentController(paymentService);



app.use('/api/v1/auth', authLimiter, authRoutes(authControllers));
app.use('/api/v1/customers', customerRoutes(customerController));
app.use('/api/v1/category', categoryRoutes(categoryController));
app.use('/api/v1/products', productRoutes(productController));
app.use('/api/v1/warehouses', warehouseRoutes(warehouseController));
app.use('/api/v1/inventory-item', inventoryItemRoutes(inventoryController));
app.use('/api/v1/stock-movements', stockMovementRoutes(stockController));
app.use('/api/v1/stock-reservation', stockReservationRoutes(reservationController));
app.use('/api/v1/inventory-orders', inventoryOrderRoutes(orderController));
app.use('/api/v1/suppliers', supplierRoutes(supplierController));
app.use('/api/v1/purchase-orders', purchaseOrderRoutes(purchaseOrderController));
app.use('/api/v1/shipments', shipmentRoutes(shipmentController));
app.use('/api/v1/payments', paymentRoutes(paymentController));
app.use('/api/v1/notifications', notificationRoutes(new NotificationController(new NotificationService(new NotificationRepositoryPrisma))));

// Health and readiness endpoints
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/ready', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'ready' });
  } catch {
    res.status(503).json({ status: 'unready' });
  }
});

app.use(errorMiddleware);

export default app;
