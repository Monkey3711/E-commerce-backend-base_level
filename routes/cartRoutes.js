const express = require("express");
const cartController = require("../controller/cartController");
const authController = require("../controller/authController");

const router = express.Router();

router.get("/",authController.protect,cartController.getAllProduct);
router.post("/add",authController.protect,cartController.addProductInCart);


module.exports = router;

