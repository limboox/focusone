const db = require("../config/db");

exports.getLecturas = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM lecturas ORDER BY id DESC");
        res.json(rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al obtener las lecturas" });
    }
};

exports.getLecturaById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM lecturas WHERE id = ?', [id]);

        if (rows.length === 0) {
            const error = new Error('Lectura no encontrada.');
            error.status = 404;
            return next(error);
        }
        res.status(200).json(rows[0]);
    } catch (error) {
        // Pasamos el error al manejador global que ya tienes en app.js
        next(error);
    }
};

exports.createLectura = async (req, res) => {
    try {
        const { titulo, autor, descripcion, genero, paginas, fecha_publicacion } = req.body;
        if (!titulo || !descripcion) {
            return res.status(400).json({ error: "Título y descripción son requeridos" });
        }

        const [result] = await db.query(
            "INSERT INTO lecturas (titulo, autor, descripcion, genero, paginas, fecha_publicacion) VALUES (?,?,?,?,?,?)",
            [titulo, autor || '', descripcion, genero || 'general', paginas || null, fecha_publicacion || null]
        );
        res.status(201).json({ id: result.insertId, message: "Lectura creada exitosamente" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al crear la lectura" });
    }
};

exports.updateLectura = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, autor, descripcion, genero, paginas, fecha_publicacion } = req.body;
        if (!titulo || !descripcion) {
            return res.status(400).json({ error: "Título y descripción son requeridos" });
        }

        const [result] = await db.query(
            "UPDATE lecturas SET titulo=?, autor=?, descripcion=?, genero=?, paginas=?, fecha_publicacion=? WHERE id=?",
            [titulo, autor || '', descripcion, genero || 'general', paginas || null, fecha_publicacion || null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Lectura no encontrada" });
        }

        res.json({ message: "Lectura actualizada exitosamente" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al actualizar la lectura" });
    }
};

exports.deleteLectura = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query("DELETE FROM lecturas WHERE id=?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Lectura no encontrada" });
        }

        res.json({ message: "Lectura eliminada exitosamente" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al eliminar la lectura" });
    }
};

// Obtener lecturas publicadas
exports.getPublicadas = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM lecturas WHERE fecha_publicacion IS NULL OR fecha_publicacion <= NOW() ORDER BY id DESC"
        );
        res.json(rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al obtener lecturas publicadas" });
    }
};

// Obtener última lectura nueva
exports.getNueva = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM lecturas WHERE fecha_publicacion IS NULL OR fecha_publicacion <= NOW() ORDER BY id DESC LIMIT 1"
        );
        
        if (rows.length === 0) {
            return res.status(404).json({ error: "No hay lecturas disponibles" });
        }
        
        res.json(rows[0]);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al obtener lectura nueva" });
    }
};
