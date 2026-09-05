<?php

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

require_once get_template_directory() . '/inc/class-blocks.php';

require_once get_template_directory() . '/inc/class-latest-posts-api.php';

$latest_posts_api = new Custom_Latest_Posts_API();

add_action(
	'rest_api_init',
	array(
		$latest_posts_api,
		'register_routes',
	)
);

function register_news_cpt() {

    $labels = array(
        'name'                  => 'News',
        'singular_name'         => 'News',
        'menu_name'             => 'News',
        'name_admin_bar'        => 'News',
        'add_new'               => 'Add News',
        'add_new_item'          => 'Add New News',
        'new_item'              => 'New News',
        'edit_item'             => 'Edit News',
        'view_item'             => 'View News',
        'all_items'             => 'All News',
        'search_items'          => 'Search News',
        'not_found'             => 'No news found',
        'not_found_in_trash'    => 'No news found in Trash',
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'show_in_rest'       => true,

        'has_archive'        => true,
        'rewrite'            => array(
            'slug'       => 'news',
            'with_front' => false,
        ),

        'supports'           => array(
            'title',
            'editor',
            'author',
            'thumbnail',
            'excerpt',
            'revisions',
        ),

        'taxonomies'         => array(
            'news_category',
        ),

        'menu_icon'          => 'dashicons-admin-post',
    );

    register_post_type( 'news', $args );
}

add_action( 'init', 'register_news_cpt' );

function register_news_category_taxonomy() {

    $labels = array(
        'name'              => 'News Categories',
        'singular_name'     => 'News Category',
        'search_items'      => 'Search News Categories',
        'all_items'         => 'All News Categories',
        'parent_item'       => 'Parent News Category',
        'parent_item_colon' => 'Parent News Category:',
        'edit_item'         => 'Edit News Category',
        'update_item'       => 'Update News Category',
        'add_new_item'      => 'Add New News Category',
        'new_item_name'     => 'New News Category Name',
        'menu_name'         => 'News Categories',
    );

    $args = array(
        'hierarchical'      => true,
        'labels'            => $labels,
        'show_ui'           => true,
        'show_admin_column' => true,
        'show_in_rest'      => true,

        'rewrite'           => array(
            'slug'       => 'news-category',
            'with_front' => false,
        ),
    );

    register_taxonomy(
        'news_category',
        array( 'news' ),
        $args
    );
}

add_action( 'init', 'register_news_category_taxonomy' );



function register_location_category_taxonomy() {

    $labels = array(
        'name'              => 'News Locations',
        'singular_name'     => 'News Location',
        'search_items'      => 'Search News Locations',
        'all_items'         => 'All News Locations',
        'parent_item'       => 'Parent News Location',
        'parent_item_colon' => 'Parent News Location:',
        'edit_item'         => 'Edit News Location',
        'update_item'       => 'Update News Location',
        'add_new_item'      => 'Add New News Location',
        'new_item_name'     => 'New News Location Name',
        'menu_name'         => 'News Locations',
    );

    $args = array(
        'hierarchical'      => true,
        'labels'            => $labels,
        'show_ui'           => true,
        'show_admin_column' => true,
        'show_in_rest'      => true,

        'rewrite'           => array(
            'slug'       => 'locations',
            'with_front' => false,
        ),
    );

    register_taxonomy(
        'locations',
        array( 'news' ),
        $args
    );
}

add_action( 'init', 'register_location_category_taxonomy' );