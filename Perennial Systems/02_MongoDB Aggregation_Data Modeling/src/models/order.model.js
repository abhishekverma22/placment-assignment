import mongoose from "mongoose";


const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      quantity: Number,
      price: Number,
    },
  ],
  totalAmount: Number,
  status: { type: String, enum: ["pending", "completed", "cancelled"] },
  orderDate: { type: Date, default: Date.now, index: true }, 
  deliveryAddress: {
    city: String,
    state: String,
  },
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
