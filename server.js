const express = require('express');
require('dotenv').config();

const prRoute = require('./Routes/prRout');
const orderRoute = require('./Routes/orderRoutes'); 

const connectDB = require("./db");
connectDB();

const app = express();

app.use(express.json());

app.use('/product', prRoute);
app.use('/orders', orderRoute); 

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`Server started on port ${port}`);

});
