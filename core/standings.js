const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/standings.json");

function defaultData() {
  return {
    A: {}, B: {}, C: {}, D: {},
    E: {}, F: {}, G: {}, H: {}
  };
}

function load() {
  if (!fs.existsSync(filePath)) {
    return defaultData();
  }
  return JSON.parse(fs.readFileSync(filePath));
}

function save(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = { load, save };
