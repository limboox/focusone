const db = require('../config/db');

// @desc    Obtener todas las frases
// @route   GET /api/frases
// @access  Private
exports.getAll = async (req, res, next) => {
    try {
        const [rows] = await db.query("SELECT * FROM frases ORDER BY id DESC");
        res.status(200).json(rows);
    } catch (error) {
        next(error);
    }
};

// @desc    Obtener frases publicadas (para usuarios)
// @route   GET /api/frases/publicadas
// @access  Private
exports.getPublicadas = async (req, res, next) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM frases WHERE fecha_publicacion IS NULL OR fecha_publicacion <= NOW() ORDER BY id DESC"
        );
        res.status(200).json(rows);
    } catch (error) {
        next(error);
    }
};

// @desc    Obtener la última frase nueva (recién publicada)
// @route   GET /api/frases/nueva
// @access  Private
exports.getNueva = async (req, res, next) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM frases WHERE fecha_publicacion IS NULL OR fecha_publicacion <= NOW() ORDER BY id DESC LIMIT 1"
        );
        res.status(200).json(rows.length > 0 ? rows[0] : null);
    } catch (error) {
        next(error);
    }
};

// @desc    Obtener una frase por su ID
// @route   GET /api/frases/:id
// @access  Private
exports.getById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM frases WHERE id = ?', [id]);

        if (rows.length === 0) {
            const error = new Error('Frase no encontrada.');
            error.status = 404;
            return next(error);
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        next(error);
    }
};

// @desc    Crear una nueva frase
// @route   POST /api/frases
// @access  Private/Admin
exports.create = async (req, res, next) => {
    try {
        const { texto, autor, categoria, fecha_publicacion } = req.body;
        if (!texto) {
            const error = new Error("El texto de la frase es requerido.");
            error.status = 400;
            return next(error);
        }

        const [result] = await db.query(
            "INSERT INTO frases (texto, autor, categoria, fecha_publicacion) VALUES (?,?,?,?)",
            [texto, autor || null, categoria || null, fecha_publicacion || null]
        );
        res.status(201).json({ id: result.insertId, message: "Frase creada exitosamente" });
    } catch (error) {
        next(error);
    }
};

// @desc    Actualizar una frase
// @route   PUT /api/frases/:id
// @access  Private/Admin
exports.update = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { texto, autor, categoria, fecha_publicacion } = req.body;

        await db.query("UPDATE frases SET texto=?, autor=?, categoria=?, fecha_publicacion=? WHERE id=?", [texto, autor || null, categoria || null, fecha_publicacion || null, id]);
        res.status(200).json({ message: "Frase actualizada exitosamente" });
    } catch (error) {
        next(error);
    }
};

// @desc    Eliminar una frase
// @route   DELETE /api/frases/:id
// @access  Private/Admin
exports.remove = async (req, res, next) => {
    try {
        const { id } = req.params;
        await db.query("DELETE FROM frases WHERE id=?", [id]);
        res.status(200).json({ message: "Frase eliminada exitosamente" });
    } catch (error) {
        next(error);
    }
};