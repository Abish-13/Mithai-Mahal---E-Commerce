import express from "express";
import Order from "../models/Order.js";
import jwt from "jsonwebtoken";

const router = express.Router();

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json('Access denied');
  try {
    const verified = jwt.verify(token, 'secret');
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json('Invalid token');
  }
};

router.post("/", auth, async (req, res) => {
  const order = new Order({
    user: req.user.id,
    items: req.body.items,
    total: req.body.total,
    address: req.body.address
  });
  await order.save();
  res.json(order);
});

router.get("/", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate('items.sweet');
  res.json(orders);
});

export default router;