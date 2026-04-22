const mongoose = require('mongoose');

const dbConnect = async () => {
    try {
        const connect = await mongoose.connect(process.env.CONNECTION_STRING);
        console.log(`db connected successfully, ${connect.connection.host}`)
    } catch (error) {
        console.log(error)
    }
}

module.exports = dbConnect