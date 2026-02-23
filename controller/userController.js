const users = require("../../project_1/model/users");
const User = require("../models/userModel");


exports.getAllUsers = async(req,res)=>{
   const users = await User.find();
   res.status(200).json(users);
}
exports.getUser = async(req,res)=>{
   const user = await User.findById(req.params.id);
   
   res.status(200).json(user);

}

exports.updateUser = async(req,res)=>{
   const newUser = await User.findByIdAndUpdate(req.params.id,req.body,{new:true});

   res.status(200).json(newUser);

}
exports.deleteUser = async(req,res)=>{
   await User.findByIdAndDelete(req.params.id);

   res.json({message:"successfully deleted"});
}