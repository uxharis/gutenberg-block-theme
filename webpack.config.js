const defaultConfig = require("@wordpress/scripts/config/webpack.config");
const path = require("path");

module.exports = {
  ...defaultConfig,

  entry: {
    "banner/index": path.resolve(process.cwd(), "blocks/banner/index.js"),

    "heading/index": path.resolve(process.cwd(), "blocks/heading/index.js"),

    "button/index": path.resolve(process.cwd(), "blocks/button/index.js"),

    "header/index": path.resolve(process.cwd(), "blocks/header/index.js"),

    "footer/index": path.resolve(process.cwd(), "blocks/footer/index.js"),

    "testimonial/index": path.resolve(
      process.cwd(),
      "blocks/testimonial/index.js",
    ),

    "testimonial/frontend": path.resolve(
      process.cwd(),
      "blocks/testimonial/frontend.js",
    ),

    "testimonial-slide/index": path.resolve(
      process.cwd(),
      "blocks/testimonial-slide/index.js",
    ),
  },

  output: {
    ...defaultConfig.output,
    path: path.resolve(process.cwd(), "build"),
  },
};
