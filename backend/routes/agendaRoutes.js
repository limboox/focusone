const express = require("express");
const router = express.Router();
const controller = require("../controllers/agendaController");
const { protect } = require("../middleware/authMiddleware");

// Todas las rutas de la agenda están protegidas y requieren que el usuario esté autenticado.

// GET /api/agenda -> Obtiene todos los eventos de la agenda del usuario logueado.
router.get("/", protect, controller.getAgenda);
// POST /api/agenda -> Crea un nuevo evento en la agenda del usuario logueado.
router.post("/", protect, controller.createAgenda);
// PUT /api/agenda/:id -> Actualiza un evento específico del usuario logueado.
router.put("/:id", protect, controller.updateAgenda);
// DELETE /api/agenda/:id -> Elimina un evento específico del usuario logueado.
router.delete("/:id", protect, controller.deleteAgenda);

module.exports = router;
