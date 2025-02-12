const mysql = require('mysql2');
require('dotenv').config();
const bcrypt = require('bcrypt');

// Crea varios hilos
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

pool.getConnection((err, connection) => {
    if (err) {
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            console.error('DATABASE CONNECTION CLOSED');
        }
        if (err.code === 'ER_CON_COUNT_ERROR') {
            console.error('TOO MANY DATABASE CONNECTIONS');
        }
        if (err.code === 'ECONNREFUSED') {
            console.error('DATABASE CONNECTION REFUSED');
        }
    }

    if (connection) connection.release();
    console.log('DataBase with name', process.env.DB_NAME, 'is connected');
    return;
});

// Actualiza de forma repetitiva en intervalos de tiempo definidos (revisar porque no maneja los errores si por ejemplo se desconecta la BD)
setInterval(() => {
    pool.query("UPDATE auditoria a SET a.finalizada = ?, a.abierta = ? WHERE a.fechafin < CURDATE() AND a.finalizada = ?", [true, false, false], (error, results, fields) => {
      if (error) throw error;
      console.log("Resultados: ",results);
    });
  }, 1 * 24 * 60 * 60 * 1000); // intervalo de 1 día expresado en milisegundos


// Función para crear un usuario admin si no existe
const createAdminUser = async () => {
  try {
    // Consultar si el usuario admin ya existe
    const [rows] = await pool.promise().query('SELECT * FROM user WHERE username = ?', [process.env.ADMIN_USERNAME]);

    if (rows.length === 0) {
      // Si el usuario admin no existe, crear uno nuevo
      const password = process.env.ADMIN_PASSWORD; // La contraseña del admin
      const hashedPassword = await bcrypt.hash(password, 10); // Asegúrate de encriptar la contraseña

      await pool.promise().query(
        'INSERT INTO user (username, password, name, email, role) VALUES (?, ?, ?, ?, ?)',
        [process.env.ADMIN_USERNAME, hashedPassword, 'Administrator', process.env.ADMIN_EMAIL, 'admin']
      );
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
  } catch (err) {
    console.error('Error creating admin user:', err);
  }
};

// Llamar a la función para crear el admin cuando se inicia la aplicación
createAdminUser();

module.exports = pool;