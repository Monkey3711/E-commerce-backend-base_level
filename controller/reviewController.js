const { findById, findByIdAndDelete } = require("../../project_1/model/users");
const Review = require("../models/reviewModel");

exports.createReview = async(req,res)=>{
    try{

        const {rating,comment} = req.body;
        const product_id = req.params.id;
        const user_id = req.user._id;
        
        const newReview = await Review.create({
            product : product_id,
            user:user_id,
            name:req.user.name,
            rating,
            comment
        })
        res.status(201).json(newReview);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
exports.getAllReview = async(req,res)=>{
    const reviews = await Review.find();
    res.status(200).json(reviews);
}

exports.getReview = async(req,res)=>{
    const review = await Review.findById(req.params.id);

    if(!review){
        return res.status(404).json({message:"not found"});
    }

    res.status(200).json(review);
}

exports.updateReview = async(req,res)=>{
    const review = await findById(req.params.id);
    if(!review){
        return res.status(404).json({message:"Review not found"});
    }
    if(review.user.toString() === req.user._id.toString){
        return res.status(403).json({message:"not authorize"});
    }

    review.rating = req.body.rating || review.rating;
    review.comment = req.body.comment || review.comment;
    
    const updateReview = await review.save();

    res.status(200).json(updateReview);
}

exports.deleteReview = async(req,res)=>{
    const review = await findById(req.params.id);
    if(!review){
        return res.status(404).json({message:"not found"});
    }
    if(review.user !== req.user._id){
        return res.status(403).json({message:"not authorize"});
    }
    
    await findByIdAndDelete(req.params.id);
    res.status(200).json({message:"successful deleted"})
}

