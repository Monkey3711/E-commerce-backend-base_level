const Product = require("../models/productModel");

exports.createProduct = async(req,res)=>{
    const {name,description,price,category,brand,stock,rating} = req.body;
    
    const product = await Product.create({
        name,
        description,
        price,
        category,
        brand,
        stock,
        rating
    })
    res.status(200).json({product});
}

exports.getAllProduct = async(req,res)=>{
    const products = await Product.find();
    res.status(200).json(products);
}

exports.getProduct = async(req,res)=>{
    const product = await Product.findById(req.params.id);

    if(!product){
        return res.status(404).json({message:"product not found"})
    }

    res.status(200).json(product);
}

exports.updateProduct = async(req,res)=>{
    const product = await Product.findByIdAndUpdate(req.params.id,req.body,{new:true})

    res.json(product);
}

exports.deleteProduct = async(req,res)=>{
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({message:"successfully deleted"});
}