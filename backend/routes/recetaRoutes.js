const express = require("express");
const router = express.Router();
const controller = require("../controllers/recetaController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

// Rutas específicas primero
router.get("/publicadas", protect, controller.getPublicadas);
router.get("/nueva/:categoria", protect, controller.getNuevaPorCategoria);

// Rutas generales
router.get("/", protect, controller.getRecetas);
router.get("/:id", protect, controller.getRecetaById);
router.post("/", [protect, isAdmin], controller.createReceta);
router.put("/:id", [protect, isAdmin], controller.updateReceta);
router.delete("/:id", [protect, isAdmin], controller.deleteReceta);

module.exports = router;