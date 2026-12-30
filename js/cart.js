// Cart page

const cartRows = document.querySelector('#cart-rows');

function createCartRow({ id, quantity }, index) {
  const product = findProduct(id);
  const url = getProductUrl(product);

  return `
    <tr data-id="${id}">
      <td class="column-number">${index + 1}</td>
      <td><a href="${url}"><img src="${product.image}" alt="${product.name}"></a></td>
      <td><a href="${url}" class="table-title">${product.name}</a></td>
      <td data-label="quantity">
        <div class="quantity">
          <button type="button" data-quantity-step="-1" aria-label="Decrease quantity"><i class="fa fa-angle-left"></i></button>
          <input type="text" inputmode="numeric" value="${quantity}" aria-label="Quantity">
          <button type="button" data-quantity-step="1" aria-label="Increase quantity"><i class="fa fa-angle-right"></i></button>
        </div>
      </td>
      <td data-label="price">${formatPrice(product.price)}</td>
      <td data-label="totle">${formatPrice(product.price * quantity)}</td>
      <td data-label="remove">
        <button class="table-remove" type="button" data-remove-from-cart="${id}" aria-label="Remove ${product.name}">
          <i class="fa fa-trash-o"></i>
        </button>
      </td>
    </tr>`;
}

function renderCart() {
  const cart = getCart();
  const total = formatPrice(getCartTotal());

  cartRows.innerHTML = cart.map(createCartRow).join('');
  document.querySelector('#cart-subtotal').textContent = total;
  document.querySelector('#cart-grand-total').textContent = total;
  document.querySelector('#cart-content').hidden = cart.length === 0;
  document.querySelector('#cart-empty').hidden = cart.length > 0;
}

cartRows.addEventListener('click', (event) => {
  const button = event.target.closest('[data-quantity-step]');
  if (!button) return;

  const id = Number(button.closest('tr').dataset.id);
  const step = Number(button.dataset.quantityStep);
  const { quantity } = getCart().find((item) => item.id === id);
  setCartQuantity(id, quantity + step);
  // The rows were drawn again, so give the focus back to the same button
  cartRows.querySelector(`[data-id="${id}"] [data-quantity-step="${step}"]`).focus();
});

cartRows.addEventListener('change', (event) => {
  setCartQuantity(Number(event.target.closest('tr').dataset.id), Number(event.target.value));
});

document.querySelector('#cart-clear').addEventListener('click', clearCart);

document.querySelector('#coupon-form').addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#coupon-note').textContent = 'This coupon code is not valid.';
});

document.querySelector('#cart-checkout').addEventListener('click', () => {
  document.querySelector('#checkout-note').textContent = 'Checkout is not available yet.';
});

document.addEventListener('shop:change', renderCart);
renderCart();
