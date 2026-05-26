import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import mysql from 'mysql2/promise'; import dotenv from 'dotenv'; dotenv.config();
const __filename=fileURLToPath(import.meta.url); const __dirname=path.dirname(__filename); const sql=fs.readFileSync(path.join(__dirname,'../../schema.sql'),'utf8');
const conn=await mysql.createConnection({host:process.env.DB_HOST||'localhost',user:process.env.DB_USER||'root',password:process.env.DB_PASSWORD||'',multipleStatements:true});
await conn.query(sql); await conn.end(); console.log('Database seeded successfully.');
