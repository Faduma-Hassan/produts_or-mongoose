const express = require('express');
const router = express.Router();

const controller = require('../Controllers/prController');

router.get('/', controller.getProducts);
router.get('/:id', controller.getProduct);
router.post('/create', controller.createProduct);
router.put('/update/:id', controller.updateProduct);
router.delete('/:id', controller.deleteProduct);

module.exports = router;
