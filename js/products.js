// Product catalog used by every page

const PRODUCTS = [
  {
    id: 1,
    name: 'Holiday Candle',
    price: 38,
    image: 'images/product/1.jpg',
    isNew: true,
    gallery: [1, 2, 3, 4].map((number) => ({
      image: `images/product-details/${number}.jpg`,
      thumbnail: `images/product-details/thumb-${number}.jpg`,
    })),
  },
  { id: 2, name: 'Christmas Tree', price: 38, image: 'images/product/2.jpg' },
  { id: 3, name: 'Santa Claus Doll', price: 38, image: 'images/product/3.jpg' },
  { id: 4, name: 'Holiday Cap', price: 38, image: 'images/product/4.jpg', isNew: true },
  { id: 5, name: 'Holiday Doll', price: 38, image: 'images/product/5.jpg' },
  { id: 6, name: 'Holiday Candle', price: 38, image: 'images/product/6.jpg' },
];

function findProduct(id) {
  return PRODUCTS.find((product) => product.id === Number(id));
}

function getProductUrl(product) {
  return `product-details.html?id=${product.id}`;
}

function formatPrice(amount) {
  return `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}
