const { findById } = require("../../project_1/model/users");
const Cart = require("../models/cartModel");

exports.getAllProduct = async(req,res)=>{
    const userId = req.user._id;
    const cartdata = await Cart.findOne({user:userId});
    
    if(!cartdata){
        return res.json({message:"cart cannot be found"});
    }
    
    res.status(200).json(cartdata);
}

exports.removeProductFromCart = async(req,res)=>{
    const userId = req.user._id;
    const {productId} = req.params;
    const cart = await Cart.findOne({user:userId});

    if(!cart){
        return res.status(404).json({message:"cart not found"});
    }

    const itemIndex = cart.items.findIndex(
        item => item.product.toString() === productId
    )
    if(itemIndex === -1){
        return res.status(404).json({message:"not found in the cart"});
    }

    cart.items.splice(itemIndex,1);
    await cart.save()
    res.status(200).json(cart);
    
}

exports.addProductInCart = async (req, res) => {
    const { productId, quantity } = req.body;
    const userId = req.user._id;

    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
        cart = await Cart.create({
            user: userId,
            items: [{ product: productId, quantity: Number(quantity) }]
        });

        return res.status(201).json(cart);
    }

    const itemIndex = cart.items.findIndex(
        item => item.product.toString() === productId
    );

    if (itemIndex > -1) {
        cart.items[itemIndex].quantity += Number(quantity);
    } else {
        cart.items.push({
            product: productId,
            quantity: Number(quantity)
        });
    }

    await cart.save();

    res.status(200).json(cart);
};




