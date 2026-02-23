const express = require("express");
const router = express.Router();
const userController = require("../controller/userController");
const authController = require("../controller/authController");

router.get("/",authController.protect, userController.getAllUsers);
router.get("/:id",authController.protect, userController.getUser);
router.put("/:id",authController.protect, userController.updateUser);
router.delete("/:id",authController.protect, userController.deleteUser);

module.exports = router;

