import Swiper from "swiper";
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";

export function initTestimonialSwiper(element) {
  const nextButton = element.querySelector(".testimonial-next");
  const prevButton = element.querySelector(".testimonial-prev");
  const pagination = element.querySelector(".testimonial-pagination");
  const slideSpacing = Number(element.dataset.slideSpacing);
  const transitionEffect = element.dataset.transitionEffect;

  const autoplay = element.dataset.autoplay === "true";
  const autoplayDelay = Number(element.dataset.autoplayDelay);
  const loop = element.dataset.loop === "true";

  const slidesDesktop = Number(element.dataset.slidesDesktop);
  const slidesTablet = Number(element.dataset.slidesTablet);
  const slidesMobile = Number(element.dataset.slidesMobile);

  const showNavigation = element.dataset.showNavigation === "true";

  const showPagination = element.dataset.showPagination === "true";

  return new Swiper(element, {
    modules: [Navigation, Pagination, Autoplay, EffectFade],

    slidesPerView: slidesMobile,

    spaceBetween: slideSpacing,

    effect: transitionEffect,

    fadeEffect: {
      crossFade: true,
    },

    breakpoints: {
      768: {
        slidesPerView: slidesTablet,
      },

      1024: {
        slidesPerView: slidesDesktop,
      },
    },

    loop,

    autoplay: autoplay
      ? {
          delay: autoplayDelay,
          disableOnInteraction: false,
        }
      : false,

    navigation: showNavigation
      ? {
          nextEl: nextButton,
          prevEl: prevButton,
        }
      : false,

    pagination: showPagination
      ? {
          el: pagination,
          clickable: true,
        }
      : false,
  });
}
