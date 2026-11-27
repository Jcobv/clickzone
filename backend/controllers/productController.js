const { randomUUID } = require("crypto");
const { load, save } = require("../db/jsonDb");

exports.getProducts = (req, res) => {
  res.json(load().products);
};

exports.getProduct = (req, res) => {
  const product = load().products.find((p) => p._id === req.params.id);
  if (!product) return res.status(404).json({ message: "Not found" });
  res.json(product);
};

exports.createProduct = (req, res) => {
  const data = load();
  const product = { _id: randomUUID(), ...req.body, createdAt: new Date() };
  data.products.push(product);
  save(data);
  res.status(201).json(product);
};

exports.updateProduct = (req, res) => {
  const data = load();
  const i = data.products.findIndex((p) => p._id === req.params.id);
  if (i === -1) return res.status(404).json({ message: "Not found" });
  data.products[i] = { ...data.products[i], ...req.body, _id: req.params.id };
  save(data);
  res.json(data.products[i]);
};

exports.deleteProduct = (req, res) => {
  const data = load();
  const i = data.products.findIndex((p) => p._id === req.params.id);
  if (i === -1) return res.status(404).json({ message: "Not found" });
  data.products.splice(i, 1);
  save(data);
  res.json({ message: "Deleted" });
};