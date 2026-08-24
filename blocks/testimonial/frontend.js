import { initTestimonialSwiper } from "./swiper";

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".testimonial-swiper").forEach((element) => {
    initTestimonialSwiper(element);
  });
});
