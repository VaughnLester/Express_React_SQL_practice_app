// db.js
import mysql from "mysql2/promise"; // use promises for async/await

// Create a connection pool (recommended)
export const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "moths63W84fg",
  database: "digital_portfolio",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
