// Cart and wishlist data, saved in localStorage.
// Every change fires a "shop:change" event so the page can update itself.

const CART_KEY = 'christ-cart'; // [{ id, quantity }]
const WISHLIST_KEY = 'christ-wishlist'; // [id]
const MAX_QUANTITY = 99;

function readList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    return Array.isArray(list) ? list : [];
  } catch (error) {
    return [];
  }
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
  document.dispatchEvent(new CustomEvent('shop:change'));
}

// Keep other open tabs in sync
window.addEventListener('storage', () => {
  document.dispatchEvent(new CustomEvent('shop:change'));
});

// Cart
function getCart() {
  return readList(CART_KEY).filter((item) => item && findProduct(item.id) && item.quantity > 0);
}

function getCartCount() {
  return getCart().reduce((count, item) => count + item.quantity, 0);
}

function getCartTotal() {
  return getCart().reduce((total, item) => total + findProduct(item.id).price * item.quantity, 0);
}

function addToCart(id, quantity = 1) {
  const item = getCart().find((cartItem) => cartItem.id === id);
  setCartQuantity(id, (item ? item.quantity : 0) + quantity);
}

function setCartQuantity(id, quantity) {
  const cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === id);
  const newQuantity = Math.min(Math.max(Math.round(quantity) || 1, 1), MAX_QUANTITY);

  if (item) {
    item.quantity = newQuantity;
  } else {
    cart.push({ id, quantity: newQuantity });
  }
  saveList(CART_KEY, cart);
}

function removeFromCart(id) {
  saveList(CART_KEY, getCart().filter((item) => item.id !== id));
}

function clearCart() {
  saveList(CART_KEY, []);
}

// Wishlist
function getWishlist() {
  return readList(WISHLIST_KEY).filter((id) => findProduct(id));
}

function isInWishlist(id) {
  return getWishlist().includes(id);
}

function toggleWishlist(id) {
  if (isInWishlist(id)) {
    removeFromWishlist(id);
  } else {
    saveList(WISHLIST_KEY, [...getWishlist(), id]);
  }
}

function removeFromWishlist(id) {
  saveList(WISHLIST_KEY, getWishlist().filter((wishlistId) => wishlistId !== id));
}
