const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    brand: { type: String, required: true },
    color: { type: String, default: "Black" },
    price: { type: Number, required: true },
    weight: { type: String, default: "" },
    sensor: { type: String, default: "" },
    connectivity: { type: String, default: "Wireless" },
    mouseType: { type: String, default: "Symmetrical" },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    badge: { type: String, default: "" },
    image: { type: String, default: "" },
    stock: { type: Number, default: 10 },
    description: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);