const fs = require("fs");
const { readFile, writeFile } = fs.promises;
const process = require("process");
const axios = require("axios");

function printError(label, target, err) {
  console.error(`${label} ${target}:`);
  console.error(`  ${err}`);
  process.exit(1);
}

async function write(outPath, contents) {
  try {
    await writeFile(outPath, contents, "utf8");
  } catch (err) {
    printError("Couldn't write", outPath, err);
  }
}

async function cat(path) {
  try {
    return await readFile(path, "utf8");
  } catch (err) {
    printError("Error reading", path, err);
  }
}

async function webCat(url) {
  try {
    return (await axios.get(url)).data;
  } catch (err) {
    printError("Error fetching", url, err);
  }
}

async function main() {
  let out = null;
  let input = null;

  if (process.argv[2] === "--out") {
    out = process.argv[3];
    input = process.argv[4];

    if (!out || !input) {
      console.error(
        "Usage: node step3-using-promise-fs.js --out <output-filename> <path-or-url>"
      );
      process.exit(1);
    }
  } else {
    input = process.argv[2];

    if (!input) {
      console.error("Usage: node step3-using-promise-fs.js <path-or-url>");
      process.exit(1);
    }
  }

  const isUrl = input.startsWith("http://") || input.startsWith("https://");
  const contents = isUrl ? await webCat(input) : await cat(input);

  if (out) {
    await write(out, contents); // per instructions: no output on success
  } else {
    console.log(contents);
  }
}

main();