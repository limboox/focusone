const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    try {
        // CORRECCIÓN: Se esperan 'correo' y 'clave' desde el frontend, no 'email' y 'password'.
        const { nombre, correo, clave } = req.body;

        // 1. Validación de campos requeridos
        if (!nombre || !correo || !clave) {
            // Mensaje de error corregido para ser consistente.
            return res.status(400).json({ error: "Nombre, correo y contraseña son requeridos." });
        }

        // 2. Verificar si el usuario ya existe
        const [existingUser] = await db.query("SELECT id FROM usuarios WHERE email = ?", [correo]);
        if (existingUser.length > 0) {
            return res.status(409).json({ error: "El correo electrónico ya está registrado." });
        }

        const hashed = await bcrypt.hash(clave, 10);

        const [result] = await db.query(
            "INSERT INTO usuarios (nombre, email, password) VALUES (?,?,?)",
            [nombre, correo, hashed]
        );

        // 3. Devolver un estado 201 Created para indicar éxito en la creación.
        res.status(201).json({ message: "Usuario registrado exitosamente." });
    } catch (e) {
        if (e && e.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: "El correo electrónico ya está registrado." });
        }
        console.error(e);
        res.status(500).json({ error: "Error registrando usuario" });
    }
};

exports.login = async (req, res) => {
    try {
        // CORRECCIÓN: Se esperan 'correo' y 'clave' desde el frontend.
        const { correo, clave } = req.body;

        if (!correo || !clave) {
            return res.status(400).json({ error: "Correo y contraseña son requeridos." });
        }

        const [rows] = await db.query(
            "SELECT * FROM usuarios WHERE email = ?",
            [correo]
        );

        // Si no se encuentra el usuario, o la contraseña no coincide,
        // se devuelve el mismo mensaje de error genérico por seguridad.
        if (rows.length === 0) { 
            return res.status(401).json({ error: "Email o contraseña incorrectos." });
        }

        const user = rows[0];
        const match = await bcrypt.compare(clave, user.password);
        if (!match) return res.status(401).json({ error: "Email o contraseña incorrectos." });

        const token = jwt.sign(
            {
                id: user.id,
                nombre: user.nombre,
                rol: user.rol
            },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({ token, usuario: { nombre: user.nombre, correo: user.email, rol: user.rol } });
    } catch (e) {
        console.error(e);
        res.status(500).json({ error: "Error en login" });
    }
};
