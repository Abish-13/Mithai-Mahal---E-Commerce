import mongoose from "mongoose";

const sweetSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  description: String
});

export default mongoose.model("Sweet", sweetSchema);
