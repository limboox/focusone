const bcrypt = require("bcryptjs");

async function generarHash() {
  // CAMBIA AQUÍ TU CONTRASEÑA
  const password = process.argv[2] || "1234"; 
  const hash = await bcrypt.hash(password, 10);

  console.log("\n=== HASH GENERADO ===");
  console.log("Contraseña:", password);
  console.log("Hash:", hash);
  console.log("\n✅ Copia el hash y actualízalo en la base de datos:\n");
  console.log(`UPDATE usuarios SET password = '${hash}' WHERE email = 'admin@focusone.com';\n`);
}

generarHash();
