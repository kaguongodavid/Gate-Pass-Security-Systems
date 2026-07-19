const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');

async function checkInStaff(req, res) {
    const { employeeId, name, department } = req.body;

    if (!employeeId || !name || !department) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    const result = await db.query(
        `INSERT INTO staff (id, employee_id, name, department)
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [uuidv4(), employeeId, name, department]
    );

    res.status(201).json(result.rows[0]);
}

async function getAllStaff(req, res) {
    const result = await db.query('SELECT * FROM staff ORDER BY entry_time DESC');
    res.json(result.rows);
}

async function checkOutStaff(req, res) {
    const { id } = req.params;
    const result = await db.query(
        `UPDATE staff SET status = 'Left', exit_time = NOW() WHERE id = $1 RETURNING *`,
        [id]
    );
    if (result.rows.length === 0) {
        return res.status(404).json({ error: 'Staff not found' });
    }
    res.json(result.rows[0]);
}

module.exports = { checkInStaff, getAllStaff, checkOutStaff };