// Shared behaviour: sticky header, mobile menu, search, mini cart, scroll to top

const header = document.querySelector('.header');
const headerTop = header.querySelector('.header-top');
const headerBar = header.querySelector('.header-bar');
const scrollTopButton = document.querySelector('.scroll-top');

function updateOnScroll() {
  headerBar.classList.toggle('is-sticky', window.scrollY >= headerTop.offsetHeight);
  scrollTopButton.classList.toggle('is-visible', window.scrollY > 300);
}

window.addEventListener('scroll', updateOnScroll, { passive: true });
window.addEventListener('resize', updateOnScroll);
updateOnScroll();

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Placeholder links must not jump to the top of the page
document.addEventListener('click', (event) => {
  if (event.target.closest('a[href="#"]')) {
    event.preventDefault();
  }
});

// Opens or closes a panel and keeps its button in sync
function setOpen(button, panel, isOpen) {
  panel.classList.toggle('is-open', isOpen);
  button.setAttribute('aria-expanded', String(isOpen));
}

// Mobile menu
const menuToggle = header.querySelector('.menu-toggle');
const mainMenu = header.querySelector('.main-menu');

menuToggle.addEventListener('click', () => {
  const isOpen = !mainMenu.classList.contains('is-open');
  setOpen(menuToggle, mainMenu, isOpen);
  menuToggle.firstElementChild.className = isOpen ? 'ion-android-close' : 'ion-navicon';
});

header.querySelectorAll('.sub-menu-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const isExpanded = button.parentElement.classList.toggle('is-expanded');
    button.setAttribute('aria-expanded', String(isExpanded));
    button.textContent = isExpanded ? '-' : '+';
  });
});

// Search form
const searchToggle = header.querySelector('.search-toggle');
const searchForm = header.querySelector('.search-form');

searchToggle.addEventListener('click', () => {
  const isOpen = !searchForm.classList.contains('is-open');
  setOpen(searchToggle, searchForm, isOpen);
  searchToggle.firstElementChild.className = isOpen ? 'ion-android-close' : 'ion-ios-search-strong';
});

// Mini cart
const cartToggle = header.querySelector('.cart-toggle');
const miniCart = header.querySelector('.mini-cart');

cartToggle.addEventListener('click', () => {
  setOpen(cartToggle, miniCart, !miniCart.classList.contains('is-open'));
});

document.addEventListener('click', (event) => {
  // composedPath still holds items that were just removed from the page
  if (!event.composedPath().includes(miniCart.parentElement)) {
    setOpen(cartToggle, miniCart, false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setOpen(cartToggle, miniCart, false);
  }
});
