const express = require("express");
const router = express.Router();
const reviewController = require("../controller/reviewController");
const authController = require("../controller/authController");


router.get("/",authController.protect,reviewController.getAllReview);
router.post("/:id",authController.protect,reviewController.createReview);

router.get("/:id",authController.protect,reviewController.getReview);
router.put("/:id",authController.protect,authController.roles("member","non-member"),reviewController.updateReview);
router.delete("/:id",authController.protect,authController.roles("member","non-member"),reviewController.deleteReview);


module.exports = router;
