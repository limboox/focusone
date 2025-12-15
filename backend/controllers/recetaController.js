const db = require("../config/db");

exports.getRecetas = async (req, res, next) => {
    try {
        const [rows] = await db.query("SELECT * FROM recetas ORDER BY id DESC");
        res.status(200).json(rows);
    } catch (error) {
        next(error);
    }
};

exports.getRecetaById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM recetas WHERE id = ?', [id]);

        if (rows.length === 0) {
            const error = new Error('Receta no encontrada.');
            error.status = 404;
            return next(error);
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        next(error);
    }
};

exports.createReceta = async (req, res, next) => {
    try {
        const { titulo, descripcion, ingredientes, categoria, calorias, imagen, fecha_publicacion } = req.body;
        if (!titulo || !descripcion) {
            const error = new Error("Título y descripción son requeridos");
            error.status = 400;
            return next(error);
        }

        const [result] = await db.query(
            "INSERT INTO recetas (titulo, descripcion, ingredientes, categoria, calorias, imagen, fecha_publicacion) VALUES (?,?,?,?,?,?,?)",
            [titulo, descripcion, ingredientes || '', categoria || 'general', calorias || null, imagen || '', fecha_publicacion || null]
        );
        res.status(201).json({ id: result.insertId, message: "Receta creada exitosamente." });
    } catch (error) {
        next(error);
    }
};

exports.updateReceta = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { titulo, descripcion, ingredientes, categoria, calorias, imagen, fecha_publicacion } = req.body;
        if (!titulo || !descripcion) {
            const error = new Error("Título y descripción son requeridos");
            error.status = 400;
            return next(error);
        }

        await db.query(
            "UPDATE recetas SET titulo=?, descripcion=?, ingredientes=?, categoria=?, calorias=?, imagen=?, fecha_publicacion=? WHERE id=?",
            [titulo, descripcion, ingredientes || '', categoria || 'general', calorias || null, imagen || '', fecha_publicacion || null, id]
        );

        res.status(200).json({ message: "Receta actualizada exitosamente." });
    } catch (error) {
        next(error);
    }
};

exports.deleteReceta = async (req, res, next) => {
    try {
        const { id } = req.params;
        await db.query("DELETE FROM recetas WHERE id=?", [id]);
        res.status(200).json({ message: "Receta eliminada exitosamente." });
    } catch (error) {
        next(error);
    }
};

// Obtener recetas publicadas (con fecha_publicacion)
exports.getPublicadas = async (req, res, next) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM recetas WHERE fecha_publicacion IS NULL OR fecha_publicacion <= NOW() ORDER BY id DESC"
        );
        res.status(200).json(rows);
    } catch (error) {
        next(error);
    }
};

// Obtener última receta nueva por categoría
exports.getNuevaPorCategoria = async (req, res, next) => {
    try {
        const { categoria } = req.params;
        const [rows] = await db.query(
            "SELECT * FROM recetas WHERE categoria = ? AND (fecha_publicacion IS NULL OR fecha_publicacion <= NOW()) ORDER BY id DESC LIMIT 1",
            [categoria]
        );
        
        if (rows.length === 0) {
            return res.status(404).json({ error: "No hay recetas disponibles en esta categoría" });
        }
        
        res.status(200).json(rows[0]);
    } catch (error) {
        next(error);
    }
};