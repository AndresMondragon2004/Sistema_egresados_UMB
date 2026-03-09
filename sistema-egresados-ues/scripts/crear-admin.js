// scripts/crear-admin.js
const bcrypt = require('bcryptjs');

async function generarHash() {
  const password = 'Admin123!';
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  
  console.log('=================================');
  console.log('HASH GENERADO PARA EL ADMIN');
  console.log('=================================');
  console.log('Email: admin@ues.edu.mx');
  console.log('Password: Admin123!');
  console.log('Hash:', hash);
  console.log('=================================');
  console.log('\nCopia este SQL y ejecútalo en Supabase:\n');
  console.log(`DELETE FROM usuarios WHERE email = 'admin@ues.edu.mx';`);
  console.log(`\nINSERT INTO usuarios (email, password_hash, nombre, rol) VALUES`);
  console.log(`  ('admin@ues.edu.mx', '${hash}', 'Administrador UES', 'admin');`);
  console.log('=================================');
}

generarHash();