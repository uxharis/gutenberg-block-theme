import { InnerBlocks } from "@wordpress/block-editor";

export default function Save({ attributes }) {
  const {
    autoplay,
    autoplayDelay,
    loop,
    slidesDesktop,
    slidesTablet,
    slidesMobile,
    showNavigation,
    showPagination,
    contentAlignment,
    equalHeight,
    slideSpacing,
    transitionEffect,
  } = attributes;

  return (
    <div
      className={`testimonial-slide swiper-slide ${
        equalHeight ? "is-equal-height" : ""
      }`}
      style={{
        textAlign: contentAlignment,
      }}
    >
      <div
        className="testimonial-swiper swiper"
        data-autoplay={autoplay}
        data-autoplay-delay={autoplayDelay}
        data-loop={loop}
        data-slides-desktop={slidesDesktop}
        data-slides-tablet={slidesTablet}
        data-slides-mobile={slidesMobile}
        data-show-navigation={showNavigation}
        data-show-pagination={showPagination}
        data-content-alignment={contentAlignment}
        data-equal-height={equalHeight}
        data-slide-spacing={slideSpacing}
        data-transition-effect={transitionEffect}
      >
        <div className="swiper-wrapper">
          <InnerBlocks.Content />
        </div>

        {showNavigation && (
          <>
            <button
              type="button"
              className="testimonial-prev swiper-button-prev"
              aria-label="Previous testimonial"
            />

            <button
              type="button"
              className="testimonial-next swiper-button-next"
              aria-label="Next testimonial"
            />
          </>
        )}

        {showPagination && (
          <div className="testimonial-pagination swiper-pagination" />
        )}
      </div>
    </div>
  );
}
