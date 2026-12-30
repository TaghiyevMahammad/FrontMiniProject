# FrontMiniProject

**Live site:** https://frontminiprojectbymaga.netlify.app/

Christ - Christmas Gift Shop. Responsive gift shop built with plain HTML, CSS and
JavaScript, based on the
[Christ template](https://htmldemo.net/christ/christ/index.html).

Open `index.html` in a browser. Nothing has to be installed.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `shop.html` | Product catalog |
| `product-details.html?id=1` | Product details |
| `contact.html` | Contact information and form |
| `cart.html` | Cart |
| `wishlist.html` | Wishlist |

## Folders

```
css/      base.css, header.css, footer.css and components.css are shared,
          the other files belong to one page (table.css: cart and wishlist)
js/       products.js   product data
          storage.js    cart and wishlist in localStorage
          main.js       header, menu, search, scroll to top
          shop-actions.js   cart and wishlist buttons, mini cart
          the other files belong to one page
images/   pictures, grouped by section
vendor/   Font Awesome and Ionicons icon fonts
```

To add a product, add an entry to the `PRODUCTS` list in `js/products.js`.

The contact form sends its data to `mail.php`, which is not part of this project.
