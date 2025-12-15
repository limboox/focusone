const db = require("../config/db");

// --- FUNCIÓN DE UTILIDAD (CALCULADORA) ---

const REGLAS_FINANCIERAS = {
    "50-30-20": { necesidades: 0.50, gustos: 0.30, ahorro: 0.20 },
    "70-20-10": { necesidades: 0.70, gustos: 0.20, ahorro: 0.10 },
    "60-20-20": { necesidades: 0.60, gustos: 0.20, ahorro: 0.20 }
};

exports.calcular = (req, res) => {
    const { monto, regla } = req.body;

    if (!monto || !regla) {
        return res.status(400).json({ error: "Monto y regla son requeridos." });
    }

    const montoNumerico = parseFloat(monto);
    if (isNaN(montoNumerico) || montoNumerico <= 0) {
        return res.status(400).json({ error: "El monto debe ser un número positivo." });
    }

    if (!REGLAS_FINANCIERAS[regla]) {
        return res.status(400).json({ error: "Regla no válida. Las reglas disponibles son: " + Object.keys(REGLAS_FINANCIERAS).join(", ") });
    }

    const calc = REGLAS_FINANCIERAS[regla];

    res.json({
        regla,
        total: montoNumerico,
        necesidades: montoNumerico * calc.necesidades,
        gustos: montoNumerico * calc.gustos,
        ahorro: montoNumerico * calc.ahorro
    });
};

// --- FUNCIONES CRUD PARA LA TABLA 'finanzas' ---

exports.getFinanzas = async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT * FROM finanzas WHERE user_id = ? ORDER BY fecha DESC",
            [req.user.id]
        );
        res.json(rows);
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error obteniendo registros financieros" });
    }
};

exports.createFinanza = async (req, res) => {
    try {
        const { tipo, monto, descripcion, categoria, fecha } = req.body;

        if (!tipo || !monto) {
            return res.status(400).json({ error: "Tipo y monto son requeridos" });
        }
        if (tipo !== 'ingreso' && tipo !== 'gasto') {
            return res.status(400).json({ error: "El tipo debe ser 'ingreso' o 'gasto'" });
        }

        const [result] = await db.query(
            "INSERT INTO finanzas (user_id, tipo, monto, descripcion, categoria, fecha) VALUES (?, ?, ?, ?, ?, ?)",
            [req.user.id, tipo, monto, descripcion || null, categoria || 'necesidades', fecha || new Date()]
        );
        res.status(201).json({ id: result.insertId, message: "Registro financiero creado" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error creando registro financiero" });
    }
};

exports.updateFinanza = async (req, res) => {
    try {
        const { id } = req.params;
        const { tipo, monto, descripcion } = req.body;

        if (!tipo || !monto) {
            return res.status(400).json({ error: "Tipo y monto son requeridos" });
        }

        const [result] = await db.query(
            "UPDATE finanzas SET tipo = ?, monto = ?, descripcion = ? WHERE id = ? AND user_id = ?",
            [tipo, monto, descripcion || null, id, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Registro no encontrado o sin permisos para actualizar" });
        }
        res.json({ message: "Registro actualizado" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error actualizando registro" });
    }
};

exports.deleteFinanza = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query("DELETE FROM finanzas WHERE id = ? AND user_id = ?", [id, req.user.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Registro no encontrado o sin permisos para eliminar" });
        }
        res.json({ message: "Registro eliminado" });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error eliminando registro" });
    }
};
