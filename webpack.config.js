const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const path = require("path");
const fs = require("fs");

const blocksPath = path.resolve(process.cwd(), "blocks");

const entries = {};

fs.readdirSync(blocksPath).forEach((block) => {
  const blockPath = path.join(blocksPath, block);
  const indexFile = path.join(blockPath, "index.js");

  if (fs.statSync(blockPath).isDirectory() && fs.existsSync(indexFile)) {
    entries[`${block}/index`] = indexFile;

    const frontendFile = path.join(blockPath, "frontend.js");

    if (fs.existsSync(frontendFile)) {
      entries[`${block}/frontend`] = frontendFile;
    }
  }
});

module.exports = {
  ...defaultConfig,

  entry: entries,

  output: {
    ...defaultConfig.output,
    path: path.resolve(process.cwd(), "build"),
  },
};
