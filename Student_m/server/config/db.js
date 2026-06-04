import mysql from "mysql2/promise";
import "dotenv/config"; // Ensures variables are loaded if this file is hit first

const db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: process.env.SQLPASSWORD,
    database: "Student_media"
});

console.log('Connected to MySQL database via config/db.js');

export default db;