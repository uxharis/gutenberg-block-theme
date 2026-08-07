import { registerBlockType } from "@wordpress/blocks";

import Edit from "./edit";
import save from "./save";

import "./editor.css";
import "./style.css";

registerBlockType("custom-block-theme/heading", {
  edit: Edit,
  save,
});
