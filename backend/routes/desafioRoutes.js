// backend/routes/desafioRoutes.js
const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const ctrl = require("../controllers/desafioController");

// Listar todos los desafíos disponibles
router.get("/", protect, ctrl.listarDesafios);

// Obtener progreso del usuario en un desafío específico
router.get("/:desafioId/progreso", protect, ctrl.obtenerProgreso);

// Iniciar un desafío
router.post("/:desafioId/iniciar", protect, ctrl.iniciarDesafio);

// Obtener contenido de un día específico
router.get("/:desafioId/dia/:dia", protect, ctrl.obtenerContenidoDia);

// Completar un día y desbloquear el siguiente
router.post("/:desafioId/dia/:dia/completar", protect, ctrl.completarDia);

module.exports = router;
