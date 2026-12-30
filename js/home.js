// Home page sliders: hero (fade) and customer reviews (slide)

const SWIPE_DISTANCE = 50;

// Builds one dot per slide and returns a function that marks the active one
function createDots(container, count, onSelect) {
  const dots = Array.from({ length: count }, (_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Slide ${index + 1}`);
    dot.addEventListener('click', () => onSelect(index));
    container.append(dot);
    return dot;
  });

  return (activeIndex) => {
    dots.forEach((dot, index) => dot.classList.toggle('is-active', index === activeIndex));
  };
}

// Calls onSwipe(1) for a swipe to the left and onSwipe(-1) for one to the right
function addSwipe(element, onSwipe) {
  let startX = null;

  element.addEventListener('dragstart', (event) => event.preventDefault());
  element.addEventListener('pointerdown', (event) => {
    startX = event.clientX;
  });
  window.addEventListener('pointercancel', () => {
    startX = null;
  });
  window.addEventListener('pointerup', (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    startX = null;
    if (Math.abs(distance) >= SWIPE_DISTANCE) onSwipe(distance < 0 ? 1 : -1);
  });
}

function initHeroSlider(slider) {
  const slides = [...slider.querySelectorAll('.hero-slide')];
  const markDot = createDots(slider.querySelector('.slider-dots'), slides.length, show);
  let current = 0;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    markDot(current);
  }

  addSwipe(slider, (step) => show(current + step));
  show(0);
}

function initReviewsSlider(slider) {
  const track = slider.querySelector('.reviews-track');
  const slides = [...track.children];
  const count = slides.length;
  const markDot = createDots(slider.querySelector('.slider-dots'), count, show);
  let current = 0;

  // Copies at both ends let the slider loop without a visible jump
  const before = slides[count - 1].cloneNode(true);
  const after = slides[0].cloneNode(true);
  before.setAttribute('aria-hidden', 'true');
  after.setAttribute('aria-hidden', 'true');
  track.prepend(before);
  track.append(after);

  function moveTo(index, animate) {
    track.style.transition = animate ? 'transform 0.5s ease' : 'none';
    track.style.transform = `translateX(${-(index + 1) * 100}%)`;
  }

  function settle() {
    const index = (current + count) % count;
    if (index !== current) {
      current = index;
      moveTo(current, false);
      track.getBoundingClientRect(); // apply the jump before the next animation
    }
  }

  function show(index) {
    current = index;
    moveTo(current, true);
    markDot((current + count) % count);
  }

  track.addEventListener('transitionend', settle);
  addSwipe(track, (step) => {
    settle();
    show(current + step);
  });

  moveTo(0, false);
  markDot(0);
}

initHeroSlider(document.querySelector('.hero'));
initReviewsSlider(document.querySelector('.reviews-slider'));
