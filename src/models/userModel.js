const mongoose = require('mongoose')

const schema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true
    },
    password : {
        type : String,
        required : true
    },
    role : {
        type : String,
        required : true,
        enum : ['admin', 'manager', 'role']
    },
},{
    timestamps : true
})

module.exports = mongoose.model('user',schema)