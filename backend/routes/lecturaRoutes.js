const express = require("express");
const router = express.Router();
const controller = require("../controllers/lecturaController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

// --- Rutas para el contenido de Lecturas ---

// Rutas específicas primero
router.get("/publicadas", protect, controller.getPublicadas);
router.get("/nueva", protect, controller.getNueva);

// GET /api/lecturas -> Cualquier usuario logueado puede ver las lecturas.
router.get("/", protect, controller.getLecturas);

// GET /api/lecturas/:id -> Obtiene una lectura específica (útil para editar).
router.get("/:id", protect, controller.getLecturaById);

// POST, PUT, DELETE -> Solo los administradores pueden crear, actualizar o eliminar lecturas.
router.post("/", [protect, isAdmin], controller.createLectura);
router.put("/:id", [protect, isAdmin], controller.updateLectura);
router.delete("/:id", [protect, isAdmin], controller.deleteLectura);

module.exports = router;
