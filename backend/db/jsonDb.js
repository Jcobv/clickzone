const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "data.json");

function load() {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify({ products: [], users: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function save(data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

module.exports = { load, save };