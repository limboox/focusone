const mysql = require('mysql2/promise');
require('dotenv').config();

let pool;

try {
  // DB_PASSWORD puede ser cadena vacía. Exigimos que exista, pero permitimos "".
  const requiredNonEmpty = ['DB_HOST', 'DB_USER', 'DB_NAME'];
  const missing = requiredNonEmpty.filter((k) => !process.env[k]);
  if (typeof process.env.DB_PASSWORD === 'undefined') {
    missing.push('DB_PASSWORD');
  }
  if (missing.length) {
    throw new Error(`Faltan variables de entorno de BD: ${missing.join(', ')}`);
  }

  pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
  });

  // Prueba la conexión al iniciar
  pool.getConnection()
    .then(connection => {
      console.log('✅ Conexión exitosa a la base de datos.');
      connection.release();
    })
    .catch(err => {
      console.error('❌ Error al obtener una conexión del pool:', err.message);
    });
} catch (error) {
  console.error("❌ Error al crear el pool de conexiones:", error.message);
}

module.exports = pool;