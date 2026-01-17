
const express = require('express');
const router = express.Router();
const orderController = require('../Controllers/orderController');

router.get('/', orderController.getAllOrders);
router.get('/:id', orderController.getOrderById);
router.post('/create', orderController.createOrder);
router.put('/update/:id', orderController.updateOrder);
router.delete('/:id', orderController.deleteOrder);

module.exports = router;
