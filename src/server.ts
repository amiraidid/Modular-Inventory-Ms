import app from "./app";
import { prisma } from "./shared/database/prisma";
import type { Server } from "http";

const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4040;

let server: Server | null = null;

async function bootstrap() {
  try {
    await prisma.$connect();
    console.log("Database connected");

    server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });


    const shutdown = async (signal: string) => {
      console.log(`Received ${signal}. Shutting down...`);
      try {
        if (server) {
          await new Promise<void>((resolve, reject) => {
            server!.close((err) => (err ? reject(err) : resolve()));
          });
        }
        await prisma.$disconnect();
        console.log("Shutdown complete");
        process.exit(0);
      } catch (err) {
        console.error("Error during shutdown", err);
        process.exit(1);
      }
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
}

bootstrap();
