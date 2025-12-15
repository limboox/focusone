const express = require('express');
const router = express.Router();
const { getUsers, createUser, updateUser, deleteUser } = require('../controllers/userController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Todas estas rutas están protegidas y requieren rol de administrador.
// El middleware [protect, isAdmin] se ejecuta en orden:
// 1. `protect`: Verifica que el token JWT sea válido y añade `req.user`.
// 2. `isAdmin`: Verifica que `req.user.rol` sea 'admin'.
router.get('/', protect, isAdmin, getUsers);
router.post('/', protect, isAdmin, createUser);
router.put('/:id', protect, isAdmin, updateUser);
router.delete('/:id', protect, isAdmin, deleteUser);

module.exports = router;