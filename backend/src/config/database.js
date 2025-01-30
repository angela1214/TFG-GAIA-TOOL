const mysql = require('mysql2');
require('dotenv').config();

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
    console.log('DataBase is connected');
    return;
});



// Actualiza de forma repetitiva en intervalos de tiempo definidos (revisar porque no maneja los errores si por ejemplo se desconecta la BD)
setInterval(() => {
    pool.query("UPDATE auditoria a SET a.finalizada = ?, a.abierta = ? WHERE a.fechafin < CURDATE() AND a.finalizada = ?", [true, false, false], (error, results, fields) => {
      if (error) throw error;
      console.log("Resultados: ",results);
    });
  }, 1 * 24 * 60 * 60 * 1000); // intervalo de 1 día expresado en milisegundos

module.exports = pool;