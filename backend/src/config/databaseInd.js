const mysql = require('mysql2');
require('dotenv').config();

// Crea varios hilos
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_REPOSITORY_NAME,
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
    console.log('DataBase with name', process.env.DB_REPOSITORY_NAME, 'is connected');
    return;
});

module.exports = pool;