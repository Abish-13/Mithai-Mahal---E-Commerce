import express from "express";
import Sweet from "../models/Sweet.js";

const router = express.Router();

router.get("/seed", async (req, res) => {
  await Sweet.deleteMany({});
  const sweets = [
    {
      name: "Rasgulla",
      price: 120,
      image: "https://i.imgur.com/9YjzY9B.jpg",
      description: "Soft and spongy sweet"
    },
    {
      name: "Gulab Jamun",
      price: 150,
      image: "https://i.imgur.com/Hc1xZJ4.jpg",
      description: "Warm and syrupy dumplings"
    },
    {
      name: "Sandesh",
      price: 100,
      image: "https://i.imgur.com/3GZ2R2b.jpg",
      description: "Creamy cheese dessert"
    },
  ];
  const createdSweets = await Sweet.insertMany(sweets);
  res.send(createdSweets);
});

router.get("/", async (req, res) => {
  const sweets = await Sweet.find();
  res.json(sweets);
});

router.post("/", async (req, res) => {
  const sweet = new Sweet(req.body);
  await sweet.save();
  res.json(sweet);
});

export default router;
