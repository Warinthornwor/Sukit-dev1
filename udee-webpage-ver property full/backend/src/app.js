import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import prisma from "./config/prisma.js";
import adminRoutes from "./routes/adminRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import { swaggerSpec } from "./config/swagger.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));
app.get("/api/docs.json", (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.send(swaggerSpec);
});

// Routes
app.get("/", (req, res) => {
  res.json({ message: "Backend API is running!" });
});

app.get("/api/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use("/api/admin", adminRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/user", userRoutes);

export default app;
