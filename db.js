const mysql = require('mysql2/promise');

const conn = mysql.createPool({
  host: 'localhost',
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: 'hotel_booking',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = conn;