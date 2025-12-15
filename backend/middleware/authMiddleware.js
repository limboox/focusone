const jwt = require('jsonwebtoken');

// Middleware para verificar el token en rutas protegidas
exports.protect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
        try {
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded; // Añade los datos del usuario (id, rol, etc.) a la petición
            next();
        } catch (error) {
            res.status(401).json({ error: 'Token no válido o expirado' });
        }
    } else {
        res.status(401).json({ error: 'No autorizado, no hay token' });
    }
};

// Middleware para verificar si el usuario es administrador
exports.isAdmin = (req, res, next) => {
    if (req.user && req.user.rol === 'admin') {
        next();
    } else {
        res.status(403).json({ error: 'Acceso denegado. Se requiere rol de administrador.' });
    }
};