import { registerBlockType } from "@wordpress/blocks";

import metadata from "./block.json";
import "./editor.css";
import "./style.css";

import Edit from "./edit";
import Save from "./save";

registerBlockType(metadata.name, {
  edit: Edit,
  save: Save,
});
