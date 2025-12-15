const express = require("express");
const app = express();
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

// 1. Middlewares Esenciales
// Seguridad HTTP básica
app.use(helmet());

// CORS configurado (admite múltiples orígenes separados por coma)
const envOrigins = (process.env.FRONTEND_ORIGIN || "").split(",").map(s => s.trim()).filter(Boolean);
const defaultOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:5500",
  "http://localhost:5500",
];
const allowedOrigins = Array.from(new Set([...defaultOrigins, ...envOrigins]));
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true); // requests server-to-server o same-origin
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  optionsSuccessStatus: 204,
}));

// Parser JSON
app.use(express.json());

// Rate limiting básico para evitar abuso
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 300, // 300 requests por IP por ventana
});
app.use(limiter);

// Ping de salud
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// 2. Definición de Rutas
// Se registra cada conjunto de rutas con un prefijo base (ej. /api/auth).
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/agenda", require("./routes/agendaRoutes"));
app.use("/api/progreso", require("./routes/progresoRoutes"));
app.use("/api/finanzas", require("./routes/finanzasRoutes"));

// Rutas de contenido general (no específicas de un usuario)
app.use("/api/frases", require("./routes/frasesRoutes"));
app.use("/api/lecturas", require("./routes/lecturaRoutes"));
app.use("/api/rutinas", require("./routes/rutinaRoutes"));
app.use("/api/recetas", require("./routes/recetaRoutes"));

// Sistema de desafíos progresivos
app.use("/api/desafios", require("./routes/desafioRoutes"));

// 3. Middleware de Manejo de Errores
// Este middleware se ejecutará si alguna ruta anterior llama a next(error)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    error: err.message || "Ha ocurrido un error inesperado en el servidor.",
  });
});

// 4. Arranque del Servidor
const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => console.log(`✅ Servidor corriendo en puerto ${PORT}`));
}

module.exports = app;
