const fs = require("fs");
const path = require("path");

const blocksPath = path.resolve(__dirname, "blocks");
const buildPath = path.resolve(__dirname, "build");

fs.readdirSync(blocksPath).forEach((block) => {
  const blockPath = path.join(blocksPath, block);
  const blockJson = path.join(blockPath, "block.json");

  if (fs.statSync(blockPath).isDirectory() && fs.existsSync(blockJson)) {
    const buildBlockPath = path.join(buildPath, block);

    fs.mkdirSync(buildBlockPath, { recursive: true });

    fs.copyFileSync(blockJson, path.join(buildBlockPath, "block.json"));
  }
});

console.log("Block JSON files copied successfully.");
