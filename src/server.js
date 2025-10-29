import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// Todas las rutas se importan desde sus respectivos archivos de rutas

// Importar rutas
import profileRoutes from "./routes/profile/index.js";
import notificationRoutes from "./routes/notification/index.js";
import authRoutes from "./routes/auth/index.js";
import foodRoutes from "./routes/food/index.js";
import waterRoutes from "./routes/water/index.js";
import exerciseRoutes from "./routes/exercise/index.js";
import routineRoutes from "./routes/routine/index.js";
import dashboardRoutes from "./routes/dashboard/index.js";
import recipeRoutes from "./routes/recipe/index.js";
import rmRoutes from "./routes/rm/index.js";
import foodSearchIARoutes from "./routes/foodSearchIA/index.js";
import subscriptionRoutes from "./routes/subscription/index.js";
import chatRoutes from "./routes/chat/index.js";

import swaggerUI from "swagger-ui-express";
import specs from "../swagger/swagger.js";
import { NotFoundError, ValidationError, ForbiddenError } from "./utils/errors.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    maxAge: 0
  })
);
app.use(express.json());

// Middleware para evitar caché en todas las respuestas
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.setHeader('Surrogate-Control', 'no-store');
  next();
});

// Rutas de autenticación
app.use("/api", authRoutes);

// Rutas de alimentos
app.use("/api", foodRoutes);

// Rutas de agua
app.use("/api", waterRoutes);

// Rutas de ejercicios
app.use("/api", exerciseRoutes);

// Rutas de rutina
app.use("/api", routineRoutes);

// Rutas de RM
app.use("/api", rmRoutes);

// Rutas de búsqueda de alimentos IA
app.use("/api", foodSearchIARoutes);

// Rutas de dashboard
app.use("/api", dashboardRoutes);

// Usar rutas de recetas
app.use("/api", recipeRoutes);

// Rutas de suscripción
app.use("/api", subscriptionRoutes);

// Rutas para el perfil del usuario
app.use("/api", profileRoutes);
app.use("/api", notificationRoutes);

// Rutas de chat
app.use("/api", chatRoutes);

// Configuración de Swagger UI
app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(specs));

// Endpoint de salud para UptimeRobot
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Manejador de errores tipados
app.use((err, req, res, next) => {
  console.error("Error del servidor:", err);
  if (err instanceof ValidationError) {
    return res.status(400).json({ error: err.message });
  }
  if (err instanceof NotFoundError) {
    return res.status(404).json({ error: err.message });
  }
  if (err instanceof ForbiddenError) {
    return res.status(403).json({ error: err.message });
  }
  res.status(500).json({ error: "Error interno del servidor" });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});