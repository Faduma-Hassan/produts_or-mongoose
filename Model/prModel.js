const mongoose = require("mongoose");


const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: String,
    stock: Number
}, {
    timestamps: true
});


const Product = mongoose.model("Product", productSchema);


async function getAll() {
    return await Product.find();
}


async function getById(id) {
    return await Product.findById(id);
}


async function insert(data) {
    const product = new Product(data);
    return await product.save();
}


async function update(id, newData) {
    return await Product.findByIdAndUpdate(
        id,
        newData,
        { new: true }
    );
}


async function remove(id) {
    return await Product.findByIdAndDelete(id);
}

module.exports = {
    getAll,getById,insert,update,remove
};
