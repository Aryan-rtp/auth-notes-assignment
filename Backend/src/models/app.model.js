const mongoose = require('mongoose');

const login_schema = new mongoose.Schema({
    name:"String",
    email:"String",
    password:"String",
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
})

const model = mongoose.model("user_login", login_schema);

module.exports=model;