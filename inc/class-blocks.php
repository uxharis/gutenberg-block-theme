<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class Custom_Block_Theme_Blocks {

    public function __construct() {
        add_action( 'init', array( $this, 'register_blocks' ) );
    }

    public function register_blocks() {

        $build_path = get_template_directory() . '/build';

        $block_json_files = glob( $build_path . '/*/block.json' );

        foreach ( $block_json_files as $block_json ) {

            $block_path = dirname( $block_json );

            register_block_type( $block_path );

        }

    }

}

new Custom_Block_Theme_Blocks();