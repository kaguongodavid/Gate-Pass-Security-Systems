const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

async function logVehicle(req, res) {
    const { registration, type, driver, company, parkingLocation } = req.body;

    if (!registration || !type || !driver || !parkingLocation) {
        return res.status(400).json({ error: 'All required fields must be filled' });
    }

    const result = await db.query(
        `INSERT INTO vehicles (id, registration, type, driver, company, parking_location)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [uuidv4(), registration, type, driver, company || null, parkingLocation]
    );

    res.status(201).json(result.rows[0]);
}

async function getAllVehicles(req, res) {
    const result = await db.query('SELECT * FROM vehicles ORDER BY time_in DESC');
    res.json(result.rows);
}

async function logVehicleExit(req, res) {
    const { id } = req.params;
    const result = await db.query(
        `UPDATE vehicles SET status = 'Exited', time_out = NOW() WHERE id = $1 RETURNING *`,
        [id]
    );
    if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json(result.rows[0]);
}

module.exports = { logVehicle, getAllVehicles, logVehicleExit };