const express = require('express');
const dbConnect = require('./config/dbConnect');
const router = require('./routes/authRoutes');
const userRouter = require('./routes/userRoutes');
const dotenv = require('dotenv').config();

const app = express();

dbConnect();

app.use(express.json())

app.use('/api/auth', router);

app.use('/api/users', userRouter);

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`App is running on ${PORT}`)
})