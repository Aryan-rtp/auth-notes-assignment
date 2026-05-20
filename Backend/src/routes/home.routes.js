const express = require('express');
const routes = express.Router();
const {check_user} = require('../middleware/check.middleware');


routes.get('/home', check_user, (req,res)=>{
    res.status(200).json({message:"Welcome to the home page" , user:req.user});
});

module.exports=routes;