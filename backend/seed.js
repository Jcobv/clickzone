require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Product = require("./models/Product");
const User = require("./models/User");


const base = {
  connectivity: "Wireless",
  mouseType: "Symmetrical",
  sensor: "PixArt PAW3395",
};

const products = [
  { ...base, name: "F1 Pro", brand: "ATK", color: "Black", price: 4350, weight: "49g", rating: 4.8, reviews: 128, badge: "ULTRALIGHT", image: "/images/atk-black.jpg" },
  { ...base, name: "X2V2", brand: "Pulsar", color: "White", price: 6300, weight: "53g", rating: 4.9, reviews: 246, badge: "BEST SELLER", image: "/images/pulsar-white.jpg" },
  { ...base, name: "G PRO X SUPERLIGHT 2", brand: "Logitech", color: "Black", price: 10000, weight: "60g", sensor: "HERO 2", rating: 4.9, reviews: 382, badge: "PRO CHOICE", image: "/images/logitech-black.jpg" },
  { ...base, name: "F1 Pro", brand: "ATK", color: "White", price: 4399, weight: "49g", rating: 4.8, reviews: 128, badge: "ULTRALIGHT", image: "/images/atk-white.jpg" },
  { ...base, name: "X2V2", brand: "Pulsar", color: "Black", price: 6300, weight: "53g", rating: 4.9, reviews: 246, badge: "BEST SELLER", image: "/images/pulsar-black.jpg" },
  { ...base, name: "G PRO X SUPERLIGHT 2", brand: "Logitech", color: "White", price: 10000, weight: "60g", sensor: "HERO 2", rating: 4.9, reviews: 382, badge: "PRO CHOICE", image: "/images/logitech-white.jpg" },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany();
  await Product.insertMany(products);
  await User.deleteMany();
  const password = await bcrypt.hash("123456", 10);
  await User.insertMany([
    { name: "Admin", email: "admin@clickzone.com", password, role: "admin" },
    { name: "Ron", email: "ron@gmail.com", password, role: "user" },
  ]);
  console.log("Seeded 6 products and 2 users");
  process.exit();
};

seed();