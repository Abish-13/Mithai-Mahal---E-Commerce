import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    sweet: { type: mongoose.Schema.Types.ObjectId, ref: 'Sweet' },
    quantity: Number
  }],
  total: Number,
  address: String,
  status: { type: String, default: 'pending' }
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);