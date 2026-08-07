const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const path = require("path");

module.exports = {
  ...defaultConfig,

  entry: {
    "banner/index": path.resolve(process.cwd(), "blocks/banner/index.js"),

    "heading/index": path.resolve(process.cwd(), "blocks/heading/index.js"),

    "button/index": path.resolve(process.cwd(), "blocks/button/index.js"),
  },

  output: {
    ...defaultConfig.output,
    path: path.resolve(process.cwd(), "build"),
  },
};
