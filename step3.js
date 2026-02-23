const fs = require("fs");
const process = require("process");
const axios = require("axios");

function printError(label, target, err) {
  console.error(`${label} ${target}:`);
  console.error(`  ${err}`);
  process.exit(1);
}

function handleOutput(text, out) {
  if (out) {
    fs.writeFile(out, text, "utf8", function (err) {
      if (err) {
        printError("Couldn't write", out, err);
      }
    });
  } else {
    console.log(text);
  }
}

function cat(path, out) {
  fs.readFile(path, "utf8", function (err, data) {
    if (err) {
      printError("Error reading", path, err);
    }
    handleOutput(data, out);
  });
}

async function webCat(url, out) {
  try {
    const resp = await axios.get(url);
    handleOutput(resp.data, out);
  } catch (err) {
    printError("Error fetching", url, err);
  }
}

let out = null;
let input = null;

if (process.argv[2] === "--out") {
  out = process.argv[3];
  input = process.argv[4];

  if (!out || !input) {
    console.error("Usage: node step3.js --out <output-filename> <path-or-url>");
    process.exit(1);
  }
} else {
  input = process.argv[2];

  if (!input) {
    console.error("Usage: node step3.js <path-or-url>");
    process.exit(1);
  }
}

const isUrl = input.startsWith("http://") || input.startsWith("https://");

if (isUrl) {
  webCat(input, out);
} else {
  cat(input, out);
}