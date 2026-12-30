// Wishlist page

function createWishlistRow(id, index) {
  const product = findProduct(id);
  const url = getProductUrl(product);

  return `
    <tr>
      <td class="column-number">${index + 1}</td>
      <td><a href="${url}"><img src="${product.image}" alt="${product.name}"></a></td>
      <td><a href="${url}" class="table-title">${product.name}</a></td>
      <td data-label="stock status"><span class="table-stock">in stock</span></td>
      <td data-label="price">${formatPrice(product.price)}</td>
      <td><button class="dark-button" type="button" data-add-to-cart="${id}">add to cart</button></td>
      <td data-label="remove">
        <button class="table-remove" type="button" data-remove-from-wishlist="${id}" aria-label="Remove ${product.name}">
          <i class="fa fa-trash-o"></i>
        </button>
      </td>
    </tr>`;
}

function renderWishlist() {
  const wishlist = getWishlist();
  document.querySelector('#wishlist-rows').innerHTML = wishlist.map(createWishlistRow).join('');
  document.querySelector('#wishlist-content').hidden = wishlist.length === 0;
  document.querySelector('#wishlist-empty').hidden = wishlist.length > 0;
}

document.querySelector('#wishlist-rows').addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove-from-wishlist]');
  if (button) removeFromWishlist(Number(button.dataset.removeFromWishlist));
});

// Redraw only when the list itself changed, so "added" stays visible on the cart buttons
let shownWishlist = '';
function updateWishlist() {
  const wishlist = getWishlist().join();
  if (wishlist === shownWishlist && wishlist !== '') return;
  shownWishlist = wishlist;
  renderWishlist();
}

document.addEventListener('shop:change', updateWishlist);
updateWishlist();
