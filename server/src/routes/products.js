const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove } = require('../controllers/productController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAll);
router.get('/:id', getById);
router.post('/', authMiddleware, adminMiddleware, upload.single('image'), create);
router.put('/:id', authMiddleware, adminMiddleware, upload.single('image'), update);
router.delete('/:id', authMiddleware, adminMiddleware, remove);

module.exports = router;