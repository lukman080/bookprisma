const express = require('express');
const router = express.Router();
const bookController = require('../controllers/categoryController');
router.get('/', categoryController.getCategorys);
router.get('/:id', categoryController.getCategoryById);
router.post('/', categoryController.createCategory);
module.exports = router;