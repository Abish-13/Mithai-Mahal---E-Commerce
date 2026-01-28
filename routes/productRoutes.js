import express from "express";
import Product from "../models/productModel.js";

const router = express.Router();

// Seed products
router.get("/seed", async (req, res) => {
  await Product.deleteMany({}); // clear existing products
  const products = [
    {
      name: "Rasgulla",
      price: 120,
      image: "https://i.imgur.com/9YjzY9B.jpg",
      countInStock: 10,
    },
    {
      name: "Gulab Jamun",
      price: 150,
      image: "https://i.imgur.com/Hc1xZJ4.jpg",
      countInStock: 15,
    },
    {
      name: "Sandesh",
      price: 100,
      image: "https://i.imgur.com/3GZ2R2b.jpg",
      countInStock: 8,
    },
  ];

  const createdProducts = await Product.insertMany(products);
  res.send(createdProducts);
});

// Get all products
router.get("/", async (req, res) => {
  const products = await Product.find({});
  res.send(products);
});

export default router;
