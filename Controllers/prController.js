const prModel = require('../Model/prModel');

const getProducts = async (req, res) => {
    try {
        const data = await prModel.getAll();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getProduct = async (req, res) => {
    try {
        const data = await prModel.getById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const result = await prModel.insert(req.body);
        res.json({ message: 'Product created', result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const result = await prModel.update(req.params.id, req.body);
        res.json({ message: 'Product updated', result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const result = await prModel.remove(req.params.id);
        res.json({ message: 'Product deleted', result });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
};
