// "use strict";

// const slides = document.querySelectorAll(".slide");
// console.log(slides);

// let currentSlide = 0;
// let maxSlide = slides.length;

// console.log(currentSlide);

// const goToSlide = function (slide) {
//   slides.forEach((s, i) => {
//     s.style.transform = `translateX(${100 * (i - slide)}%)`;
//   });
// };

// const nextSlide = function () {
//   if (currentSlide === maxSlide - 1) {
//     currentSlide = 0;
//   } else {
//     currentSlide++;
//   }

//   goToSlide(currentSlide);
// };

// setInterval(nextSlide, 3000);


"use strict";

const buttons = document.querySelectorAll("[data-carousel-button]");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const offset = button.dataset.carouselButton === "next" ? 1 : -1;
    const carousel = button.closest("[data-carousel]");
    if (!carousel) return;

    const slidesContainer = carousel.querySelector("[data-slides]");
    if (!slidesContainer) return;

    const slides = slidesContainer.children;
    const activeSlide = slidesContainer.querySelector("[data-active]");
    if (!activeSlide) return;

    let newIndex = [...slides].indexOf(activeSlide) + offset;
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;

    slides[newIndex].dataset.active = true;
    delete activeSlide.dataset.active;
  });
});