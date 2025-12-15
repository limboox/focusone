const express = require("express");
const router = express.Router();
const controller = require("../controllers/finanzasController");
const { protect } = require("../middleware/authMiddleware");

// --- Ruta de Utilidad (Pública) ---
// POST /api/finanzas/calcular -> Realiza un cálculo de presupuesto basado en una regla.
router.post("/calcular", controller.calcular);

// --- Rutas CRUD para Registros Financieros (Protegidas) ---

// GET /api/finanzas -> Obtiene todos los registros financieros del usuario logueado.
router.get("/", protect, controller.getFinanzas);
// POST /api/finanzas -> Crea un nuevo registro financiero para el usuario logueado.
router.post("/", protect, controller.createFinanza);
// PUT /api/finanzas/:id -> Actualiza un registro financiero específico del usuario.
router.put("/:id", protect, controller.updateFinanza);
// DELETE /api/finanzas/:id -> Elimina un registro financiero específico del usuario.
router.delete("/:id", protect, controller.deleteFinanza);

module.exports = router;
