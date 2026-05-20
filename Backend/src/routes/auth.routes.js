const express = require('express');
const routes = express.Router();
const {login_auth, register_auth, admin_register_auth, admin_auth} = require('../middleware/auth.middleware');

routes.post('/login', login_auth,(req,res)=>{
    res.status(200).json({message:"Login successful"});
});

routes.post('/register', register_auth,(req,res)=>{
    res.status(201).json({message:"User registered successfully"});
});
routes.post('/admin/register', admin_register_auth,(req,res)=>{
    res.status(201).json({message:"Admin registered successfully"});
});
routes.post('/admin/login', admin_auth,(req,res)=>{
    res.status(200).json({message:"Admin login successful"});
});
routes.get('/logout', (req,res)=>{
    res.clearCookie('token');
    res.status(200).json({message:"Logout successful"});
});



module.exports=routes;