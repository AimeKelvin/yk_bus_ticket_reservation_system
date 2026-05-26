import { pool } from '../config/db.js';
import { busSchema } from '../utils/validators.js';
export async function getBuses(req, res){ const [rows]=await pool.query('SELECT * FROM yk_buses ORDER BY busid DESC'); res.json({success:true,data:rows}); }
export async function createBus(req,res){ const d=busSchema.parse(req.body); const [r]=await pool.query('INSERT INTO yk_buses (platenumber,totalseats,bustype) VALUES (?,?,?)',[d.platenumber,d.totalseats,d.bustype]); res.status(201).json({success:true,message:'Bus created',busid:r.insertId}); }
export async function updateBus(req,res){ const d=busSchema.parse(req.body); await pool.query('UPDATE yk_buses SET platenumber=?, totalseats=?, bustype=? WHERE busid=?',[d.platenumber,d.totalseats,d.bustype,req.params.id]); res.json({success:true,message:'Bus updated'}); }
export async function deleteBus(req,res){ await pool.query('DELETE FROM yk_buses WHERE busid=?',[req.params.id]); res.json({success:true,message:'Bus deleted'}); }
