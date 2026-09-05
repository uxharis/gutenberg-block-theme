<?php

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * REST API endpoint for Latest Posts block.
 */
class Custom_Latest_Posts_API {

	/**
	 * Register REST API routes.
	 */
	public function register_routes() {

		register_rest_route(
			'custom-block-theme/v1',
			'/latest-posts',
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'get_latest_posts' ),
				'permission_callback' => '__return_true',
			)
		);

	}

	/**
	 * Handle Latest Posts REST API request.
	 */
	public function get_latest_posts( WP_REST_Request $request ) {

		$page = max(
			1,
			absint( $request->get_param( 'page' ) )
		);

		$post_type = sanitize_key(
			$request->get_param( 'post_type' )
		);

		$taxonomy = sanitize_key(
			$request->get_param( 'taxonomy' )
		);

		$category = absint(
			$request->get_param( 'category' )
		);

		$orderby = sanitize_key(
			$request->get_param( 'orderby' )
		);

		$order = strtolower(
			sanitize_key( $request->get_param( 'order' ) )
		);

		/*
		 * Default values.
		 */
		$post_type = $post_type ?: 'post';
		$orderby   = $orderby ?: 'date';
		$order     = $order ?: 'desc';

		/*
		 * Validate Post Type.
		 */
		$post_type_object = get_post_type_object( $post_type );

		if (
			! $post_type_object ||
			! $post_type_object->public
		) {
			return new WP_Error(
				'invalid_post_type',
				'Invalid post type.',
				array(
					'status' => 400,
				)
			);
		}

		/*
		 * Allowed ordering values.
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
		 * Validate taxonomy.
		 */
		if ( $taxonomy ) {

			$taxonomies = get_object_taxonomies(
				$post_type,
				'objects'
			);

			if (
				! isset( $taxonomies[ $taxonomy ] ) ||
				! $taxonomies[ $taxonomy ]->hierarchical
			) {
				$taxonomy = '';
			}
		}

		/*
		 * Build query.
		 */
		$query_args = array(
			'post_type'      => $post_type,
			'post_status'    => 'publish',
			'posts_per_page' => 6,
			'paged'          => $page,
			'orderby'        => $orderby,
			'order'          => $order,
		);

		/*
		 * Add taxonomy filter.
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

		$query = new WP_Query( $query_args );

		/*
		 * Generate posts HTML.
		 *
		 * For this first production REST version,
		 * we return rendered card HTML so the frontend
		 * can replace only the block content.
		 */
		ob_start();

		if ( $query->have_posts() ) :

			while ( $query->have_posts() ) :

				$query->the_post();
				?>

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
							<?php esc_html_e(
								'Read More',
								'custom-block-theme'
							); ?>
						</a>

					</div>

				</article>

				<?php

			endwhile;

		else :

			?>
			<p>
				<?php esc_html_e(
					'No posts found.',
					'custom-block-theme'
				); ?>
			</p>
			<?php

		endif;

		$posts_html = ob_get_clean();

		wp_reset_postdata();

		/*
		 * Return JSON response.
		 */
		return rest_ensure_response(
			array(
				'html'        => $posts_html,
				'currentPage' => $page,
				'totalPages'  => (int) $query->max_num_pages,
			)
		);

	}
}