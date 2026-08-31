/******/ (() => { // webpackBootstrap
/*!********************************!*\
  !*** ./blocks/faq/frontend.js ***!
  \********************************/
document.addEventListener("DOMContentLoaded", () => {
  const faqSections = document.querySelectorAll(".ux-faq");
  faqSections.forEach(faq => {
    const faqItems = faq.querySelectorAll(".ux-faq-item");
    const allowMultiple = faq.dataset.allowMultiple === "true";
    const iconStyle = faq.dataset.iconStyle || "plus";
    faq.classList.add(`ux-icon-${iconStyle}`);
    if (!faqItems.length) {
      return;
    }
    faqItems.forEach((item, index) => {
      const question = item.querySelector(".custom-heading");
      const answer = item.querySelector(".faq-answers");
      if (!question || !answer) {
        return;
      }
      answer.style.overflow = "hidden";
      answer.style.maxHeight = "0px";
      answer.style.transition = "max-height 0.3s ease";
      if (index === 0) {
        item.classList.add("is-open");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
      question.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        if (isOpen) {
          item.classList.remove("is-open");
          answer.style.maxHeight = "0px";
          return;
        }
        if (!allowMultiple) {
          faqItems.forEach(otherItem => {
            const otherAnswer = otherItem.querySelector(".faq-answers");
            if (otherItem !== item && otherAnswer) {
              otherItem.classList.remove("is-open");
              otherAnswer.style.maxHeight = "0px";
            }
          });
        }
        item.classList.add("is-open");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      });
    });
  });
});
/******/ })()
;
//# sourceMappingURL=frontend.js.map