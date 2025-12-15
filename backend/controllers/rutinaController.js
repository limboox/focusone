const db = require("../config/db");

exports.getRutinas = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM rutinas ORDER BY id DESC");
        res.json(rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al obtener las rutinas" });
    }
};

exports.getPublicadas = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM rutinas WHERE fecha_publicacion IS NULL OR fecha_publicacion <= NOW() ORDER BY id DESC"
        );
        res.json(rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al obtener las rutinas publicadas" });
    }
};

exports.getNueva = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM rutinas WHERE fecha_publicacion IS NULL OR fecha_publicacion <= NOW() ORDER BY id DESC LIMIT 1"
        );
        res.json(rows.length > 0 ? rows[0] : null);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al obtener la nueva rutina" });
    }
};

exports.createRutina = async (req, res) => {
    try {
        const { titulo, descripcion, nivel, tipo, fecha_publicacion, imagen_url } = req.body;
        if (!titulo || !descripcion) {
            return res.status(400).json({ error: "Título y descripción son requeridos" });
        }

        const [result] = await db.query(
            "INSERT INTO rutinas (titulo, descripcion, nivel, tipo, fecha_publicacion, imagen_url) VALUES (?, ?, ?, ?, ?, ?)",
            [titulo, descripcion, nivel || 'principiante', tipo || 'general', fecha_publicacion || null, imagen_url || null]
        );
        res.status(201).json({ id: result.insertId, message: "Rutina creada exitosamente" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al crear la rutina" });
    }
};

exports.updateRutina = async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, descripcion, nivel, tipo, fecha_publicacion, imagen_url } = req.body;
        if (!titulo || !descripcion) {
            return res.status(400).json({ error: "Título y descripción son requeridos" });
        }

        const [result] = await db.query(
            "UPDATE rutinas SET titulo=?, descripcion=?, nivel=?, tipo=?, fecha_publicacion=?, imagen_url=? WHERE id=?",
            [titulo, descripcion, nivel || 'principiante', tipo || 'general', fecha_publicacion || null, imagen_url || null, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Rutina no encontrada" });
        }

        res.json({ message: "Rutina actualizada exitosamente" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al actualizar la rutina" });
    }
};

exports.deleteRutina = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query("DELETE FROM rutinas WHERE id=?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Rutina no encontrada" });
        }

        res.json({ message: "Rutina eliminada exitosamente" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al eliminar la rutina" });
    }
};

exports.getById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query("SELECT * FROM rutinas WHERE id=?", [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ error: "Rutina no encontrada" });
        }
        
        res.json(rows[0]);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error al obtener la rutina" });
    }
};
