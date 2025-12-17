import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, index: true }, // index for category search
  price: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
