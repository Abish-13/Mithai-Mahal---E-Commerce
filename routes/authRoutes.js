import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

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

router.get("/seed-admin", async (req, res) => {
  const hashed = await bcrypt.hash("admin123", 10);
  const admin = new User({
    name: "Admin",
    email: "admin@sweetshop.com",
    password: hashed,
    address: "Admin Address",
    isAdmin: true
  });
  await admin.save();
  res.json({ message: "Admin created", email: "admin@sweetshop.com", password: "admin123" });
});

router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  const user = new User({ ...req.body, password: hashed });
  await user.save();
  res.json({ message: "Registered" });
});

router.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(400).json("User not found");

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.status(400).json("Wrong password");

  const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, "secret");
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, address: user.address, isAdmin: user.isAdmin } });
});

router.put("/update", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (req.body.address) user.address = req.body.address;
  await user.save();
  res.json({ message: "Updated" });
});

export default router;
