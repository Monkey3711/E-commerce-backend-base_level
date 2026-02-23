const express = require("express");
const productController = require("../controller/productController");
const authController = require("../controller/authController");

const router = express.Router();

router.get("/product",authController.protect, productController.getAllProduct);
router.get("/product/:id",authController.protect, productController.getProduct);

//ONly admin can access this
router.post("/addProduct",authController.protect, authController.roles("Admin"), productController.createProduct);
router.put("/product/:id",authController.protect, authController.roles("Admin"), productController.updateProduct);
router.delete("/product/:id",authController.protect, authController.roles("Admin"), productController.deleteProduct);


module.exports = router;

