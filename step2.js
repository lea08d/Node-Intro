const fs = require("fs");
const process = require("process");
const axios = require("axios");

function cat(path) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      console.error(`Error reading ${path}: ${err.message}`);
      process.exit(1);
    }
    console.log(data);
  });
}

async function webCat(url) {
  try {
    const resp = await axios.get(url);
    console.log(resp.data);
  } catch (err) {
    console.error(`Error fetching ${url}: ${err.message}`);
    process.exit(1);
  }
}

const input = process.argv[2];

if (!input) {
  console.error("Usage: node step2.js <path-or-url>");
  process.exit(1);
}

if (input.startsWith("http://") || input.startsWith("https://")) {
  webCat(input);
} else {
  cat(input);
}