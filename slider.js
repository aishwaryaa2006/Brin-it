const track = document.querySelector(".slider-track");
const slides = Array.from(track.children);
const visibleSlides = 3;
const slideGap = 20; // match CSS gap
const slideWidth = slides[0].getBoundingClientRect().width + slideGap;

let index = 0;

// Clone first 'visibleSlides' slides for seamless looping
for (let i = 0; i < visibleSlides; i++) {
  const clone = slides[i].cloneNode(true);
  track.appendChild(clone);
}

function moveSlider() {
  index++;
  track.style.transition = "transform 0.8s ease-in-out";
  track.style.transform = `translateX(-${slideWidth * index}px)`;

  if (index === slides.length) {
    // reset after original slides
    setTimeout(() => {
      track.style.transition = "none";
      track.style.transform = `translateX(0)`;
      index = 0;
    }, 800); // match transition duration
  }
}

// Recursive timeout for smooth pause
function startSlider() {
  moveSlider();
  setTimeout(startSlider, 1800); // 0.8s scroll + 1s pause
}

startSlider();
