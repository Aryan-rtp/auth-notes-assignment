const { json } = require('express');
const usermodel = require('../models/app.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookies = require('cookie-parser');


const login_auth = async (req , res, next)=>{
    try{
        const {email,password}=req.body;
        const user = await usermodel.findOne({email:email});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
    
        const match = await bcrypt.compare(password, user.password);
        if(!match){
            return res.status(401).json({message:"Invalid credentials"});
        }
        const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:'2h'});
        res.cookie('token', token, {httpOnly:true});


        next();
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}

const register_auth = async (req , res, next)=>{
    try{
        const {name,email,password}=req.body;
        const existingUser = await usermodel.findOne({email:email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        } 
        const hash = await bcrypt.hash(password, 10);

        const user = await usermodel.create({name,email,password:hash});

        const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:'2h'});
        res.cookie('token', token, {httpOnly:true});
        
        next();
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}
const admin_register_auth = async (req , res, next)=>{ 
    try{
        const {name,email,password}=req.body;
        const existingUser = await usermodel.findOne({email:email});
        if(existingUser){
            return res.status(400).json({message:"User already exists"});
        }   
        const hash = await bcrypt.hash(password, 10);

        const user = await usermodel.create({name,email,password:hash, role:"admin"}); 
        const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:'2h'});
        res.cookie('token', token, {httpOnly:true});
        
        next(); 
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}
const admin_auth = async (req , res, next)=>{
    try {
        const {email,password} = req.body;
        const user = await usermodel.findOne({email:email});
        if(!user){
            return res.status(404).json({message:"admin not found"});
        }
        if(user.role !== "admin"){
            return res.status(403).json({message:"Forbidden"});
        }

        const match = await bcrypt.compare(password, user.password);
        if(!match){
            return res.status(401).json({message:"Invalid credentials"});
        }
        const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:'2h'});
        res.cookie('token', token, {httpOnly:true});


        next();
    } catch (error) {
        res.status(500).json(
            {message:"Internal server error", error:error.message}
        );
    }
    
}

module.exports={login_auth, register_auth, admin_register_auth, admin_auth};