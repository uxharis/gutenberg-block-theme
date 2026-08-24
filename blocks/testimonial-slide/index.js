import { registerBlockType } from "@wordpress/blocks";

import "./style.css";
import "./editor.css";

import metadata from "./block.json";
import Edit from "./edit";
import Save from "./save";

registerBlockType(metadata.name, {
  edit: Edit,
  save: Save,
});
