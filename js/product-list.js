// Renders the product cards on the home and shop pages

function createProductCard(product) {
  const url = getProductUrl(product);
  const label = product.isNew ? '<span class="product-label">New</span>' : '';

  return `
    <article class="product">
      <div class="product-image">
        <a href="${url}"><img src="${product.image}" alt="${product.name}"></a>
        <button class="product-wishlist" type="button" data-wishlist-toggle="${product.id}">
          <i class="fa fa-heart-o"></i>
        </button>
        ${label}
      </div>
      <h5 class="product-title"><a href="${url}">${product.name}</a></h5>
      <a href="shop.html" class="product-category">Catalog</a>
      <p class="product-price">${formatPrice(product.price)}</p>
      <button class="product-button" type="button" data-add-to-cart="${product.id}">add to cart</button>
    </article>`;
}

document.querySelector('.product-grid').innerHTML = PRODUCTS.map(createProductCard).join('');
