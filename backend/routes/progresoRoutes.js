const express = require("express");
const router = express.Router();
const controller = require("../controllers/progresoController");
const { protect } = require("../middleware/authMiddleware");

// Todas las rutas de progreso están protegidas y requieren que el usuario esté autenticado.

// GET /api/progreso -> Obtiene todos los registros de progreso del usuario logueado.
router.get("/", protect, controller.getProgreso);
// POST /api/progreso -> Crea un nuevo registro de progreso para el usuario logueado.
router.post("/", protect, controller.createProgreso);
// PUT /api/progreso/:id -> Actualiza un registro de progreso específico del usuario.
router.put("/:id", protect, controller.updateProgreso);
// DELETE /api/progreso/:id -> Elimina un registro de progreso específico del usuario.
router.delete("/:id", protect, controller.deleteProgreso);

module.exports = router;
