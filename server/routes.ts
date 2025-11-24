import type { Express } from "express";
import { createServer, type Server } from "http";

import lubricantRouter from "./routes/lubricant";

export async function registerRoutes(app: Express): Promise<Server> {
  // All API routes
  app.use("/api/lubricant", lubricantRouter);

  // Create the HTTP server wrapper
  const httpServer = createServer(app);
  return httpServer;
}
