const express = require("express")
const app = express()
const port = 4000

require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const cartRoutes = require("./routes/cartRoutes");
const connectDB = require("./config/db");

connectDB();
app.use(express.json());

app.use("/api",productRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/review",reviewRoutes);
app.use("/api/cart",cartRoutes);

app.listen(port,()=>{
    console.log(`App is running on port ${port}`)
})
