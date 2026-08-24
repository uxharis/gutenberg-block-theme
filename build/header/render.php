<?php
/**
 * Custom Header Block
 */
?>

<header class="site-header">

    <div class="site-header__inner">

        <div class="site-header__logo">
            <a href="<?php echo esc_url(home_url('/')); ?>">
                <?php bloginfo('name'); ?>
            </a>
        </div>

        <nav class="site-header__navigation">
            <?php
            wp_nav_menu([
                'theme_location' => 'primary',
                'container'      => false,
            ]);
            ?>
        </nav>

    </div>

</header>