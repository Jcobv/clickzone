const express = require("express");
const router = express.Router();
const c = require("../controllers/productController");
const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminOnly");

router.get("/", c.getProducts);
router.get("/:id", c.getProduct);
router.post("/", auth, adminOnly, c.createProduct);
router.put("/:id", auth, adminOnly, c.updateProduct);
router.delete("/:id", auth, adminOnly, c.deleteProduct);

module.exports = router;