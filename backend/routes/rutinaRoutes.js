// backend/routes/rutinaRoutes.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/rutinaController");
const { protect } = require("../middleware/authMiddleware");
const { isAdmin } = require("../middleware/authMiddleware"); // Usamos el isAdmin del mismo archivo

// --- Rutas para el contenido de Rutinas ---

// GET /api/rutinas/publicadas -> Rutinas ya publicadas
router.get("/publicadas", protect, controller.getPublicadas);

// GET /api/rutinas/nueva -> Última rutina nueva
router.get("/nueva", protect, controller.getNueva);

// GET /api/rutinas -> Todas las rutinas (admin)
router.get("/", protect, controller.getRutinas);

// GET /api/rutinas/:id -> Obtener una rutina por ID (admin)
router.get("/:id", [protect, isAdmin], controller.getById);

// POST, PUT, DELETE -> Solo los administradores pueden crear, actualizar o eliminar rutinas.
router.post("/", [protect, isAdmin], controller.createRutina);
router.put("/:id", [protect, isAdmin], controller.updateRutina);
router.delete("/:id", [protect, isAdmin], controller.deleteRutina);

module.exports = router;
