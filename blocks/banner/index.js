import { registerBlockType } from '@wordpress/blocks';

import Edit from './edit';
import save from './save';

import './editor.css';
import './style.css';

registerBlockType('custom-block-theme/banner', {
    edit: Edit,
    save,
});