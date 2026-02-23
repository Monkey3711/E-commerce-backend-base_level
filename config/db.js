const mongoose = require("mongoose");

const connectDB = async ()=>{
    try{
        mongoose.connect("mongodb+srv://chakma:hsw6xDl7HVsEK2H4@blogs.nampcdn.mongodb.net/");
        console.log("mongoDB is Connected...");
        console.log(process.env.MONGO_URI);
    }catch(err){
        console.log("MongooseDB connection failed...",error.message);
        process.exit(1);
    }
}


module.exports = connectDB;