require("dotenv").config();

const mysql = require("mysql2/promise");

const conexion = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
   allowPublicKeyRetrieval:
  ["localhost", "127.0.0.1"].includes(process.env.DB_HOST) ||
  (process.env.DB_HOST || "").endsWith(".railway.internal")
});

module.exports = conexion;