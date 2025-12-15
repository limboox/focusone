const db = require("../config/db");

exports.getProgreso = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM progreso WHERE user_id = ? ORDER BY fecha DESC",
      [req.user.id]
    );
    res.json(rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error obteniendo progreso" });
  }
};

exports.createProgreso = async (req, res) => {
  try {
    const { peso, descripcion } = req.body;
    const pesoNumerico = parseFloat(peso);

    if (isNaN(pesoNumerico) || pesoNumerico <= 0) {
      return res.status(400).json({ error: "El peso es requerido y debe ser un número positivo." });
    }

    // La columna 'fecha' tiene un valor por defecto CURRENT_TIMESTAMP, no es necesario insertarla manualmente.
    const [result] = await db.query(
      "INSERT INTO progreso (user_id, peso, descripcion) VALUES (?,?,?)",
      [req.user.id, pesoNumerico, descripcion || null]
    );

    res.status(201).json({ id: result.insertId, message: "Registro de progreso creado exitosamente" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error creando progreso" });
  }
};

exports.updateProgreso = async (req, res) => {
  try {
    const { id } = req.params;
    const { peso, descripcion } = req.body;
    const pesoNumerico = parseFloat(peso);

    if (isNaN(pesoNumerico) || pesoNumerico <= 0) {
      return res.status(400).json({ error: "El peso es requerido y debe ser un número positivo." });
    }

    const [result] = await db.query(
      "UPDATE progreso SET peso = ?, descripcion = ? WHERE id = ? AND user_id = ?",
      [pesoNumerico, descripcion || null, id, req.user.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Registro no encontrado o sin permisos para actualizar." });
    }

    res.json({ message: "Registro de progreso actualizado exitosamente" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error actualizando progreso" });
  }
};

// --- FUNCIÓN AÑADIDA ---
exports.deleteProgreso = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.query("DELETE FROM progreso WHERE id = ? AND user_id = ?", [id, req.user.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Registro no encontrado o sin permisos para eliminar." });
    }
    res.json({ message: "Registro de progreso eliminado exitosamente" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Error eliminando progreso" });
  }
};
