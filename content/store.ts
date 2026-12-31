/** Copy for the shop, product and cart pages. */
export const store = {
  shop: {
    metaTitle: "Shop | Ridged",
    outline: "SHOP",
    tag: "Discover Our Exquisite Selections",
    title: "All Energy Drinks",
    add: "Add to cart",
    added: "Added",
  },
  product: {
    back: "Back to shop",
    quantity: "Quantity",
    add: "Add to cart",
    added: "Added to your cart.",
    viewCart: "View cart",
    imagesLabel: "Product images",
    showImage: "Show image",
    wishlist: "Add to wishlist:",
    moreTitle: "More From The Shop",
  },
  cart: {
    metaTitle: "Cart | Ridged",
    title: "Your Cart",
    empty: "Your cart is empty.",
    browse: "Browse the shop",
    remove: "Remove",
    summary: "Order Summary",
    subtotal: "Subtotal",
    shipping: "Shipping",
    shippingValue: "Calculated at checkout",
    total: "Total",
    checkout: "Checkout",
    // TODO: connect a payment provider, then enable the button in CartView.
    checkoutNote: "Checkout is not connected yet, so orders cannot be placed.",
    keepShopping: "Keep shopping",
  },
  quantity: { decrease: "Decrease quantity of", increase: "Increase quantity of" },
};
