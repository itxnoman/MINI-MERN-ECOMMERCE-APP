import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    name : {type: String, requred: true},
    price: {type: Number, required: true},
    image: String,
    desc: String,
    createdAt: {type: Date, default: Date.now}
});

export default mongoose.model("Product", productSchema);