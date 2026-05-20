const usermodel = require('../models/app.model');
const jwt = require('jsonwebtoken');

const check_user = async (req , res, next)=>{
    try {
        const {token} = req.cookies;
        if(!token){
            return res.status(401).json({message:"Unauthorized"});
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await usermodel.findOne({_id:decoded.userId});
        
        req.user = user;
        
        next();
    } catch (error) {
        res.status(500).json({message:"Internal server error" , error:error.message});
    }
}



module.exports={check_user};