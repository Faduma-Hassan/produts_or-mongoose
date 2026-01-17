
const orderModel = require('../Model/orderModel');


async function getAllOrders(req, res) {
    try {
        const orders = await orderModel.getAll();
        res.json(orders);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


async function getOrderById(req, res) {
    try {
        const order = await orderModel.getById(req.params.id);
        if (!order) return res.status(404).json({ message: "Order not found" });
        res.json(order);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


async function createOrder(req, res) {
    try {
        const result = await orderModel.insert(req.body);
        res.json({ message: "Order created", result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


async function updateOrder(req, res) {
    try {
        const result = await orderModel.update(req.params.id, req.body);
        res.json({ message: "Order updated", result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}


async function deleteOrder(req, res) {
    try {
        const result = await orderModel.remove(req.params.id);
        res.json({ message: "Order deleted", result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}

module.exports = {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder
};
