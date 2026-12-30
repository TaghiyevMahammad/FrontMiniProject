// Cart and wishlist buttons plus the mini cart in the header

const cartCount = document.querySelector('.cart-count');
const miniCartItems = document.querySelector('.mini-cart-items');
const miniCartTotal = document.querySelector('.mini-cart-total span');

function createMiniCartItem({ id, quantity }) {
  const product = findProduct(id);
  const url = getProductUrl(product);

  return `
    <div class="mini-cart-item">
      <a href="${url}"><img src="${product.image}" alt="${product.name}"></a>
      <div>
        <h5><a href="${url}">${product.name}</a></h5>
        <p>${quantity} x ${formatPrice(product.price)}</p>
      </div>
      <button class="mini-cart-remove" type="button" data-remove-from-cart="${id}" aria-label="Remove ${product.name}">
        <i class="fa fa-trash-o"></i>
      </button>
    </div>`;
}

function renderMiniCart() {
  const cart = getCart();
  cartCount.textContent = getCartCount();
  miniCartTotal.textContent = formatPrice(getCartTotal());
  miniCartItems.innerHTML = cart.length
    ? cart.map(createMiniCartItem).join('')
    : '<p class="mini-cart-empty">Your cart is empty.</p>';
}

function updateWishlistButtons() {
  document.querySelectorAll('[data-wishlist-toggle]').forEach((button) => {
    const isActive = isInWishlist(Number(button.dataset.wishlistToggle));
    const icon = button.querySelector('.fa');
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
    button.setAttribute('aria-label', isActive ? 'Remove from wishlist' : 'Add to wishlist');
    icon.classList.toggle('fa-heart', isActive);
    icon.classList.toggle('fa-heart-o', !isActive);
  });
}

// Briefly confirms on the button that the product was added
function showAdded(button) {
  if (button.dataset.label) return;
  button.dataset.label = button.textContent;
  button.textContent = 'added';
  setTimeout(() => {
    button.textContent = button.dataset.label;
    delete button.dataset.label;
  }, 1500);
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const { addToCart: addId, removeFromCart: removeId, wishlistToggle: wishlistId } = button.dataset;

  if (addId) {
    const quantityInput = document.querySelector(`[data-quantity-for="${addId}"]`);
    addToCart(Number(addId), quantityInput ? Number(quantityInput.value) : 1);
    showAdded(button);
  } else if (removeId) {
    removeFromCart(Number(removeId));
  } else if (wishlistId) {
    toggleWishlist(Number(wishlistId));
  }
});

function updateShopState() {
  renderMiniCart();
  updateWishlistButtons();
}

document.addEventListener('shop:change', updateShopState);
updateShopState();
