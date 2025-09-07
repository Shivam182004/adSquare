import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import bodyParser from "body-parser";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import bookingRoutes from "./routes/bookings.routes.js";
import interestedPplRoutes from "./routes/landing.routes.js";
import adSchedule from "./scheduler/adRoutes.js";
import swaggerDocs from "./config/swagger.js";
import logger from "./libs/logger.js";
import { setupAdSocketServer } from "./sockets/scheduler.server.js";
import connectDB from './config/mongoDb.js';
import { connectGridFS } from './config/gridfsClient.js';
import fileRoutes from "./routes/files.routes.js";

dotenv.config();


const startServer = async () => {
  try {
    await connectDB(); // wait for MongoDB to connect
    connectGridFS(); // connect GridFS using the existing mongoose connection

    const app = express();

    // ✅ Middleware
    app.use(express.json({ limit: '100mb' }));
    app.use(bodyParser.urlencoded({ extended: true, limit: '100mb' }));
    app.use(bodyParser.json({ limit: '100mb' }));
    app.use(morgan("dev"));

    const allowedOrigins = [
      "http://localhost:5173",
      "https://ad-square.vercel.app",
      "http://127.0.0.1:5500",
      "https://silver-tartufo-b1f925.netlify.app",
      "https://jazzy-meerkat-992cca.netlify.app",
    ];

    // app.use(
    //   cors({
    //     origin: (origin, callback) => {
    //       callback(null, true);
    //     },
    //     methods: "GET,POST,PUT,DELETE",
    //     credentials: true,
    //   })
    // );


    app.use(cors({
      origin: "*", // or restrict to ["http://localhost:3000"]
      methods: ["GET", "POST", "PUT", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"]
    }));

    app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

    // ✅ Routes
    app.get("/", (req, res) => res.status(200).send("OK"));
    app.use("/api/v1/auth", authRoutes);
    app.use("/api/v1/admin", adminRoutes);
    app.use("/api/v1/bookings", bookingRoutes);
    app.use("/api/v1/ad-schedule", adSchedule);
    app.use("/api", interestedPplRoutes);
    app.use("/api/v1", adminRoutes);
    app.use("/api/v1/files", fileRoutes);
    // ✅ 404 Handler
    app.use((req, res, next) => {
      logger.warn(`Unhandled route: ${req.method} ${req.url}`);
      res.status(404).send("Route not found");
    });

    // ✅ Graceful Shutdown
    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGUSR2", () => shutdown("SIGUSR2"));

    // ✅ Start HTTP server
    const PORT = process.env.PORT || 8080;
    const serverInstance = app.listen(PORT, () => {
      logger.info(` Server running on http://localhost:${PORT}`);
      logger.info(`Swagger Docs Available at http://localhost:${PORT}/api-docs`);
    });

    // ✅ Setup socket server on HTTP instance
    setupAdSocketServer(app, serverInstance);

    logger.info("MORGAN ENABLED");

    function shutdown(signal) {
      console.log(`Received ${signal}. Closing server...`);
      serverInstance.close(() => {
        console.log("Server closed");
        process.exit(0);
      });
    }
  } catch (err) {
    logger.error(`❌ Server failed to start: ${err.message}`);
    process.exit(1);
  }
};

startServer();