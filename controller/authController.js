const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");

const generateToken = (id)=>{
    return jwt.sign(
        {id},
        process.env.JWT_SECRET,
        {expiresIn:"7d"}
    );
}

exports.register = async(req,res)=>{
    try{
        const {name,email,password,role} = req.body;

        const isExisting = await User.findOne({email})
        
        if(isExisting){
            return res.status(400).json({message:"eamil already in use"});
        }
        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name,
            email,
            password:hashedPassword,
            role
        });
        res.status(200).json({
            id:user._id,
            name:user.name,
            email:user.email,
            role:user.role
        })

    }catch(err){
        return res.status(500).json({message:err.message})
    }
}

exports.login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await User.findOne({email});

        if(!user){
            return res.status(404).json({message:"invalid credential"});
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(404).json({message:"invalid credential"});
        }

        res.json({
            _id:user._id,
            name:user.name,
            email:user.email,
            role:user.role,
            token:generateToken(user._id)
        })        
    }catch(err){
        return res.status(500).json({message:err.message});
    }
}


exports.protect = async(req,res,next)=>{
    try{
        const token = req.headers.authorization?.split(" ")[1];

        if(!token){
            return res.status(401).json({message:"Login first"});
        }
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        req.user = await User.findById(decode.id);
        next();
    }catch(err){
        return res.status(500).json({message:err.message});
    }
}

exports.roles = (...roles) => {
     return (req,res,next) =>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({message:"access denied"})
        }
        next();
     }
}











