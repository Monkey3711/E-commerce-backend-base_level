
const mongoose = require("mongoose");


const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true,
        trime:true
    },
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    role:{
        type:String,
        enum:["Admin","member","non-menber"],
        required:true
    }
},
{timestamps:true}
);

module.exports= mongoose.model('User',userSchema);