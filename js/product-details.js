// Product details page: shows the product from the ?id= part of the address

const productId = new URLSearchParams(window.location.search).get('id') || PRODUCTS[0].id;
const product = findProduct(productId);

if (product) {
  showProduct();
  initGallery(product.gallery || [{ image: product.image }]);
  initQuantity();
  initTabs();
} else {
  document.querySelector('#product-content').hidden = true;
  document.querySelector('#product-missing').hidden = false;
}

function showProduct() {
  const subject = encodeURIComponent(product.name);
  const link = encodeURIComponent(window.location.href);

  document.title = `${product.name} | Christ - Christmas Gift Shop`;
  document.querySelector('#product-name').textContent = product.name;
  document.querySelector('#product-price').textContent = formatPrice(product.price);
  document.querySelector('#product-email').href = `mailto:?subject=${subject}&body=${link}`;
  document.querySelector('#product-add').dataset.addToCart = product.id;
  document.querySelector('#product-wishlist').dataset.wishlistToggle = product.id;
  document.querySelector('#product-quantity').dataset.quantityFor = product.id;
  document.querySelector('#product-print').addEventListener('click', () => window.print());
}

function initGallery(gallery) {
  const mainImage = document.querySelector('.gallery-main img');
  const thumbs = document.querySelector('.gallery-thumbs');
  let current = 0;

  function show(index) {
    current = (index + gallery.length) % gallery.length;
    mainImage.src = gallery[current].image;
    mainImage.alt = product.name;
    if (gallery.length === 1) return;

    // The selected image sits between its neighbours
    thumbs.innerHTML = [-1, 0, 1]
      .map((offset) => (current + offset + gallery.length) % gallery.length)
      .map((i) => `
        <button class="gallery-thumb" type="button" data-index="${i}" aria-label="Show image ${i + 1}">
          <img src="${gallery[i].thumbnail}" alt="">
        </button>`)
      .join('');
  }

  document.querySelector('.gallery-side').hidden = gallery.length === 1;
  document.querySelector('.gallery-arrow--previous').addEventListener('click', () => show(current - 1));
  document.querySelector('.gallery-arrow--next').addEventListener('click', () => show(current + 1));
  thumbs.addEventListener('click', (event) => {
    const thumb = event.target.closest('.gallery-thumb');
    if (thumb) show(Number(thumb.dataset.index));
  });

  show(0);
}

function initQuantity() {
  const input = document.querySelector('#product-quantity');

  function setQuantity(value) {
    input.value = Math.min(Math.max(Math.round(value) || 1, 1), MAX_QUANTITY);
  }

  input.addEventListener('change', () => setQuantity(Number(input.value)));
  document.querySelectorAll('[data-quantity-step]').forEach((button) => {
    button.addEventListener('click', () => {
      setQuantity(Number(input.value) + Number(button.dataset.quantityStep));
    });
  });
}

function initTabs() {
  const tabs = document.querySelectorAll('[role="tab"]');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((otherTab) => {
        const isSelected = otherTab === tab;
        otherTab.setAttribute('aria-selected', String(isSelected));
        document.getElementById(otherTab.getAttribute('aria-controls')).hidden = !isSelected;
      });
    });
  });
}
