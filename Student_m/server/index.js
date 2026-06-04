import express from "express";
import "dotenv/config"; 
import db from "./config/db.js"; 

const app = express();

app.get("/",(req,res)=>{
    res.send("<h1>Student media</h1>")
})

app.listen(process.env.PORT, async () => {
    console.log(`App is running on port ${process.env.PORT}`);

    try {
        const [rows] = await db.query('SELECT 1 + 1 AS result');
        console.log('Test Query result:', rows);
    } catch (err) {
        console.error('Test Query error:', err.message);
    }
});