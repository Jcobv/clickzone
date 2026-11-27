const jwt = require("jsonwebtoken");
const { load } = require("../db/jsonDb");

module.exports = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token, access denied" });
  }

  try {
    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = load().users.find((u) => u._id === decoded.id);
    if (!user) return res.status(401).json({ message: "User not found" });
    const { password, ...safeUser } = user;
    req.user = safeUser;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};