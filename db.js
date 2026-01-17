const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log("MongoDB Connected with Mongoose");
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

module.exports = connectDB;
