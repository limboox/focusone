const express = require("express");
const router = express.Router();
const controller = require("../controllers/frasesController");
const { protect, isAdmin } = require("../middleware/authMiddleware");

router.get("/publicadas", protect, controller.getPublicadas);
router.get("/nueva", protect, controller.getNueva);
router.get("/", protect, controller.getAll);
router.get("/:id", protect, controller.getById);
router.post("/", [protect, isAdmin], controller.create);
router.put("/:id", [protect, isAdmin], controller.update);
router.delete("/:id", [protect, isAdmin], controller.remove);

module.exports = router;
