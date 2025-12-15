const db = require('../config/db');
const bcrypt = require('bcryptjs');

// @desc    Obtener todos los usuarios (solo para admin)
// @route   GET /api/users
// @access  Private/Admin
exports.getUsers = async (req, res, next) => {
    try {
        // Seleccionamos todos los campos excepto la contraseña por seguridad
        const [users] = await db.query('SELECT id, nombre, email AS correo, rol, fecha_registro AS creado_en FROM usuarios');
        res.status(200).json(users);
    } catch (error) {
        next(error); // Pasamos el error al manejador global
    }
};

// @desc    Crear un nuevo usuario (solo para admin)
// @route   POST /api/users
// @access  Private/Admin
exports.createUser = async (req, res, next) => {
    const { nombre, correo, clave, rol } = req.body;

    if (!nombre || !correo || !clave || !rol) {
        const error = new Error('Todos los campos (nombre, correo, clave, rol) son requeridos.');
        error.status = 400;
        return next(error);
    }

    try {
        const hashedPassword = await bcrypt.hash(clave, 10);
        await db.query(
            'INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)',
            [nombre, correo, hashedPassword, rol]
        );
        res.status(201).json({ message: 'Usuario creado exitosamente.' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            error.message = 'El correo electrónico ya está registrado.';
            error.status = 409;
        }
        next(error);
    }
};

// @desc    Actualizar un usuario (solo para admin)
// @route   PUT /api/users/:id
// @access  Private/Admin
exports.updateUser = async (req, res, next) => {
    const { id } = req.params;
    const { nombre, correo, rol, clave } = req.body;

    if (!nombre || !correo || !rol) {
        const error = new Error('Los campos nombre, correo y rol son requeridos.');
        error.status = 400;
        return next(error);
    }

    try {
        let query = 'UPDATE usuarios SET nombre = ?, email = ?, rol = ?';
        const params = [nombre, correo, rol];

        // Si se proporciona una nueva clave, la hasheamos y la añadimos a la consulta
        if (clave) {
            const hashedPassword = await bcrypt.hash(clave, 10);
            query += ', password = ?';
            params.push(hashedPassword);
        }

        query += ' WHERE id = ?';
        params.push(id);

        await db.query(query, params);
        res.status(200).json({ message: 'Usuario actualizado exitosamente.' });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            error.message = 'El correo electrónico ya está registrado.';
            error.status = 409;
        }
        next(error);
    }
};

// @desc    Eliminar un usuario (solo para admin)
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res, next) => {
    const { id } = req.params;

    try {
        await db.query('DELETE FROM usuarios WHERE id = ?', [id]);
        res.status(200).json({ message: 'Usuario eliminado exitosamente.' });
    } catch (error) {
        next(error);
    }
};