<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/*
 * ---------------------------------------------------------
 * 1. Get block attributes
 * ---------------------------------------------------------
 */

$category = isset( $attributes['category'] )
	? absint( $attributes['category'] )
	: 0;

$post_type = $attributes['postType'] ?? 'post';

$orderby = $attributes['orderby'] ?? 'date';

$order = $attributes['order'] ?? 'desc';

$selected_taxonomy = $attributes['taxonomy'] ?? '';

$block_id = $attributes['blockId'] ?? '';
if ( ! $block_id ) {
	$block_id = 'default';
}

/*
 * ---------------------------------------------------------
 * 2. Validate Post Type
 * ---------------------------------------------------------
 *
 * Make sure the selected Post Type actually exists.
 */

if ( ! post_type_exists( $post_type ) ) {
	$post_type = 'post';
}

/*
 * ---------------------------------------------------------
 * 3. Validate Order By and Order
 * ---------------------------------------------------------
 */

$allowed_orderby = array(
	'date',
	'title',
);

$allowed_order = array(
	'asc',
	'desc',
);

if ( ! in_array( $orderby, $allowed_orderby, true ) ) {
	$orderby = 'date';
}

if ( ! in_array( $order, $allowed_order, true ) ) {
	$order = 'desc';
}

/*
 * ---------------------------------------------------------
 * 4. Find valid taxonomy for selected Post Type
 * ---------------------------------------------------------
 *
 * First we check whether the taxonomy saved in the block
 * actually belongs to the selected Post Type.
 *
 * If it does not, we fall back to the first hierarchical
 * taxonomy available for that Post Type.
 */

$taxonomy = '';

$taxonomies = get_object_taxonomies(
	$post_type,
	'objects'
);

if (
	$selected_taxonomy &&
	isset( $taxonomies[ $selected_taxonomy ] ) &&
	$taxonomies[ $selected_taxonomy ]->hierarchical
) {
	$taxonomy = $selected_taxonomy;
} else {

	foreach ( $taxonomies as $taxonomy_object ) {

		if ( $taxonomy_object->hierarchical ) {
			$taxonomy = $taxonomy_object->name;
			break;
		}
	}
}

/*
 * ---------------------------------------------------------
 * 5. Pagination
 * ---------------------------------------------------------
 */

$pagination_key = 'latest_posts_page_' . sanitize_key( $block_id );

$is_editor_preview = defined( 'REST_REQUEST' ) && REST_REQUEST;

$current_page = isset( $_GET[ $pagination_key ] )
	? max(
		1,
		absint( $_GET[ $pagination_key ] )
	)
	: 1;

/*
 * ---------------------------------------------------------
 * 6. WP_Query arguments
 * ---------------------------------------------------------
 */

$query_args = array(
	'post_type'      => $post_type,
	'post_status'    => 'publish',
	'posts_per_page' => 6,
	'paged'          => $current_page,
	'orderby'        => $orderby,
	'order'          => $order,
);

/*
 * ---------------------------------------------------------
 * 7. Taxonomy filter
 * ---------------------------------------------------------
 *
 * Only add tax_query when both:
 * - A term/category is selected
 * - A valid taxonomy exists
 */

if ( $category && $taxonomy ) {

	$query_args['tax_query'] = array(
		array(
			'taxonomy' => $taxonomy,
			'field'    => 'term_id',
			'terms'    => $category,
		),
	);
}

/*
 * ---------------------------------------------------------
 * 8. Run Query
 * ---------------------------------------------------------
 */

$query = new WP_Query( $query_args );


/*
 * ---------------------------------------------------------
 * 9. Prevent invalid pagination pages
 * ---------------------------------------------------------
 *
 * Example:
 * If there are only 2 pages and someone manually visits
 * ?latest_posts_page=10, WordPress should not try to render
 * an invalid page.
 */
if (
	$current_page > 1 &&
	$query->max_num_pages > 0 &&
	$current_page > $query->max_num_pages
) {
	$current_page = $query->max_num_pages;

	$query_args['paged'] = $current_page;

	$query = new WP_Query( $query_args );
}

$wrapper_attributes = get_block_wrapper_attributes(
	array(
		'class'          => 'latest-posts-block',
		'data-block-id'  => $block_id,
		'data-post-type' => $post_type,
		'data-taxonomy'  => $taxonomy,
		'data-category'  => $category,
		'data-orderby'   => $orderby,
		'data-order'     => $order,
		'data-rest-url'  => esc_url(
			rest_url( 'custom-block-theme/v1/latest-posts' )
		),
	)
);

?>

<div <?php echo $wrapper_attributes; ?>>

	<?php if ( $query->have_posts() ) : ?>

		<div class="latest-posts-grid">

			<?php while ( $query->have_posts() ) : ?>

				<?php $query->the_post(); ?>

				<article class="latest-post-card">

					<?php if ( has_post_thumbnail() ) : ?>

						<a
							class="latest-post-card__image"
							href="<?php echo esc_url( get_permalink() ); ?>"
						>
							<?php
							the_post_thumbnail(
								'medium_large',
								array(
									'alt' => the_title_attribute(
										array(
											'echo' => false,
										)
									),
								)
							);
							?>
						</a>

					<?php endif; ?>

					<div class="latest-post-card__content">

						<h3 class="latest-post-card__title">

							<a
								href="<?php echo esc_url( get_permalink() ); ?>"
							>
								<?php echo esc_html( get_the_title() ); ?>
							</a>

						</h3>

						<div class="latest-post-card__excerpt">

							<?php the_excerpt(); ?>

						</div>

						<a
							class="latest-post-card__link"
							href="<?php echo esc_url( get_permalink() ); ?>"
						>
							<?php esc_html_e( 'Read More', 'custom-block-theme' ); ?>
						</a>

					</div>

				</article>

			<?php endwhile; ?>

		</div>

		<?php
		/*
		 * -----------------------------------------------------
		 * Pagination
		 * -----------------------------------------------------
		 */

		$total_pages = $query->max_num_pages;

		if ( ! $is_editor_preview && $total_pages > 1 ) :
			?>

			<nav class="latest-posts-pagination">

				<?php for ( $page = 1; $page <= $total_pages; $page++ ) : ?>

					<button
						type="button"
						class="latest-posts-pagination__button"
						data-page="<?php echo esc_attr( $page ); ?>"
						<?php if ( $page === $current_page ) : ?>
							aria-current="page"
						<?php endif; ?>
					>
						<?php echo esc_html( $page ); ?>
					</button>

				<?php endfor; ?>

			</nav>

		<?php endif; ?>

	<?php else : ?>

		<p>
			<?php esc_html_e( 'No posts found.', 'custom-block-theme' ); ?>
		</p>

	<?php endif; ?>

</div>

<?php

wp_reset_postdata();