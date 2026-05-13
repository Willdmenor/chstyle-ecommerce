const express = require('express');
const router = express.Router();
const { create, getAll, getById } = require('../controllers/orderController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.post('/', create);
router.get('/', authMiddleware, adminMiddleware, getAll);
router.get('/:id', authMiddleware, getById);

module.exports = router;