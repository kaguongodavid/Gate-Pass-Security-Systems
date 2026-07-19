const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

async function registerVisitor(req, res) {
    const { name, nationalId, phone, visiting, reason, vehicle, scannedIdImage } = req.body;

    if (!name || !nationalId || !phone || !visiting || !reason) {
        return res.status(400).json({ error: 'All required fields must be filled' });
    }

    const gatePassNumber = `GP-${Date.now()}`;

    const result = await db.query(
        `INSERT INTO visitors (id, name, national_id, phone, visiting, reason, vehicle, gate_pass_number, scanned_id_image)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
        [uuidv4(), name, nationalId, phone, visiting, reason, vehicle || null, gatePassNumber, scannedIdImage || null]
    );

    res.status(201).json(result.rows[0]);
}

async function getAllVisitors(req, res) {
    const result = await db.query('SELECT * FROM visitors ORDER BY time_in DESC');
    res.json(result.rows);
}

async function checkoutVisitor(req, res) {
    const { id } = req.params;
    const result = await db.query(
        `UPDATE visitors SET status = 'Checked Out', time_out = NOW() WHERE id = $1 RETURNING *`,
        [id]
    );
    if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Visitor not found' });
    }
    res.json(result.rows[0]);
}

module.exports = { registerVisitor, getAllVisitors, checkoutVisitor };