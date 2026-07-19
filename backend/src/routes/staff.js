const express = require('express');
const router = express.Router();
const { checkInStaff, getAllStaff, checkOutStaff } = require('../controllers/staffController');

router.post('/', checkInStaff);
router.get('/', getAllStaff);
router.put('/:id/checkout', checkOutStaff);

module.exports = router;