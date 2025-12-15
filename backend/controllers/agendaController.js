const db = require("../config/db");

exports.getAgenda = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM agenda WHERE user_id = ? ORDER BY fecha_evento DESC",
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error obteniendo agenda" });
  }
};

exports.createAgenda = async (req, res) => {
  try {
    const { titulo, descripcion, fecha_evento } = req.body;

    if (!titulo || !fecha_evento)
      return res.status(400).json({ error: "Título y fecha son requeridos" });

    const [result] = await db.query(
      "INSERT INTO agenda (user_id, titulo, descripcion, fecha_evento) VALUES (?,?,?,?)",
      [req.user.id, titulo, descripcion || null, fecha_evento]
    );

    // Devolver el ID del nuevo evento es más útil para el frontend.
    res.status(201).json({ id: result.insertId, message: "Evento creado exitosamente" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error creando evento" });
  }
};

exports.deleteAgenda = async (req, res) => {
  try {
    const { id } = req.params;
    // IMPORTANTE: Añadir user_id a la consulta para seguridad.
    // Esto asegura que un usuario solo pueda borrar sus propios eventos.
    const [result] = await db.query("DELETE FROM agenda WHERE id = ? AND user_id = ?", [id, req.user.id]);

    // Si affectedRows es 0, significa que no se encontró un evento con ese ID
    // que pertenezca al usuario actual.
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Evento no encontrado o no tienes permiso para eliminarlo" });
    }

    res.json({ message: "Evento eliminado exitosamente" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error eliminando evento" });
  }
};

// --- FUNCIÓN AÑADIDA ---
exports.updateAgenda = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, fecha_evento } = req.body;

    if (!titulo || !fecha_evento) {
      return res.status(400).json({ error: "Título y fecha son requeridos" });
    }

    const [result] = await db.query(
      "UPDATE agenda SET titulo = ?, descripcion = ?, fecha_evento = ? WHERE id = ? AND user_id = ?",
      [titulo, descripcion || null, fecha_evento, id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Evento no encontrado o no tienes permiso para actualizarlo" });
    }

    res.json({ message: "Evento actualizado exitosamente" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error actualizando evento" });
  }
};
