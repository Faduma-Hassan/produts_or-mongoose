const mongoose = require("mongoose");


const orderSchema = new mongoose.Schema({
    customerName: {
        type: String,
        required: true
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true
    }
}, {
    timestamps: true
});


const Order = mongoose.model("Order", orderSchema);


async function getAll() {
    return await Order.find().populate("productId");
}


async function getById(id) {
    return await Order.findById(id).populate("productId");
}


async function insert(data) {
    const order = new Order(data);
    return await order.save();
}


async function update(id, newData) {
    return await Order.findByIdAndUpdate(
        id,
        newData,
        { new: true }
    );
}


async function remove(id) {
    return await Order.findByIdAndDelete(id);
}

module.exports = {
    getAll, getById,insert,update,remove};
