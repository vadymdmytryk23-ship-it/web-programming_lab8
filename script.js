const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", function () {
    navMenu.classList.toggle("show");
});

const slides = document.getElementById("slides");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
const totalSlides = dots.length;

function updateSlider() {

    slides.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    dots[currentSlide].classList.add("active");
}

document.getElementById("next").addEventListener("click", function () {

    currentSlide++;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    updateSlider();
});

document.getElementById("prev").addEventListener("click", function () {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    updateSlider();
});

dots.forEach(dot => {

    dot.addEventListener("click", function () {

        currentSlide = Number(this.dataset.index);

        updateSlider();
    });
});

setInterval(function () {

    currentSlide++;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    updateSlider();

}, 3000);
