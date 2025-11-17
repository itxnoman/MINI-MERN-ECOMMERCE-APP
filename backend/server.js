import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import adminOrderRoutes from "./routes/adminOrderRoute.js";
import userRoutes from "./routes/userRoutes.js";
import dotenv from "dotenv";


dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/mern-mini-ecom");

app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api", adminOrderRoutes)
app.use("/api/users", userRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
