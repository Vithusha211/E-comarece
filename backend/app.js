
const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');
dotenv.config({path: path.join(__dirname,'config', 'config.env')})
const connectDatabase = require('./config/connectDatabase');

const products = require('./routes/product');
const order    = require('./routes/order');
// const { ppid } = require('process');


connectDatabase();
app.use(express.json());
// app.use(cors());
app.use(cors({ origin: 'http://localhost:3000' }));


app.use('/api/v1/', products);
app.use('/api/v1/', order)



app.listen(process.env.PORT, () => {
  console.log(`Server listening on port ${process.env.PORT} in ${process.env.NODE_ENV}`);
});
