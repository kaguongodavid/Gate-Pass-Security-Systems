const express = require('express');
const router = express.Router();
const { registerVisitor, getAllVisitors, checkoutVisitor } = require('../controllers/visitorController');

router.post('/', registerVisitor);
router.get('/', getAllVisitors);
router.put('/:id/checkout', checkoutVisitor);

module.exports = router;