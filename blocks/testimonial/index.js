import { registerBlockType } from "@wordpress/blocks";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import "./editor.css";
import "./style.css";

import metadata from "./block.json";
import Edit from "./edit";
import Save from "./save";

registerBlockType(metadata.name, {
  edit: Edit,
  save: Save,
});
