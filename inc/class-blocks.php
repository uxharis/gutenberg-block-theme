<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

class Custom_Block_Theme_Blocks {

    private $blocks = array(
        'banner',
        'heading',
        'button',
        'header',
        'footer',
        'testimonial',
        'testimonial-slide',
    );

    public function __construct() {
        add_action( 'init', array( $this, 'register_blocks' ) );
    }

    public function register_blocks() {

        foreach ( $this->blocks as $block ) {

            $block_path = get_template_directory() . '/build/' . $block;

            if ( file_exists( $block_path . '/block.json' ) ) {
                register_block_type( $block_path );
            }

        }

    }

}

new Custom_Block_Theme_Blocks();