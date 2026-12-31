"use client";

import Image from "next/image";
import Link from "next/link";
import { products } from "@/content/products";
import { store } from "@/content/store";
import { removeFromCart, setQuantity, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/price";
import { PillButton } from "./PillButton";
import { QuantityStepper } from "./QuantityStepper";

const copy = store.cart;

export function CartView() {
  const { items } = useCart();
  const lines = products.flatMap((product) =>
    items[product.slug] ? [{ product, quantity: items[product.slug] }] : [],
  );
  const total = formatPrice(lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0));

  if (lines.length === 0) {
    return (
      <div className="mt-32 flex flex-col items-start gap-24">
        <p className="text-18 text-grey-text">{copy.empty}</p>
        <PillButton
          href="/shop"
          className="h-52 bg-green px-28 text-18 font-medium text-white hover:opacity-85"
        >
          {copy.browse}
        </PillButton>
      </div>
    );
  }

  return (
    <div className="mt-32 grid items-start gap-40 lg:grid-cols-[1fr_calc(420*var(--spacing))] lg:gap-80">
      <ul className="divide-y divide-rule border-y border-rule">
        {lines.map(({ product, quantity }) => (
          <li key={product.slug} className="flex gap-16 py-24 md:gap-24">
            <Link
              href={`/shop/${product.slug}`}
              className="h-fit shrink-0 overflow-hidden rounded-15 bg-tag-pill hover:opacity-80"
            >
              <Image
                src={product.images[0].src}
                alt={product.images[0].alt}
                width={2732}
                height={4096}
                sizes="200px"
                className="h-110 w-90 object-cover md:h-130 md:w-130"
              />
            </Link>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-12">
              <div className="flex flex-wrap justify-between gap-x-16 gap-y-4">
                <h2 className="text-20 font-semibold">
                  <Link
                    href={`/shop/${product.slug}`}
                    className="hover:opacity-70 max-md:-my-11 max-md:inline-block max-md:py-11"
                  >
                    {product.name}
                  </Link>
                </h2>
                <p className="text-20 font-semibold">{formatPrice(product.price * quantity)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-16 gap-y-4">
                <QuantityStepper
                  name={product.name}
                  value={quantity}
                  onChange={(n) => setQuantity(product.slug, n)}
                />
                <button
                  type="button"
                  onClick={() => removeFromCart(product.slug)}
                  className="min-h-44 px-8 text-16 text-grey-text underline underline-offset-4 hover:text-green"
                >
                  {copy.remove}
                  <span className="sr-only"> {product.name}</span>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <section className="rounded-32 bg-sage p-24 text-white md:p-32">
        <h2 className="text-24 font-semibold">{copy.summary}</h2>
        <dl className="mt-24 grid grid-cols-[auto_1fr] gap-y-12 text-16 [&_dd]:text-right">
          <dt>{copy.subtotal}</dt>
          <dd>{total}</dd>
          <dt>{copy.shipping}</dt>
          <dd>{copy.shippingValue}</dd>
          <dt className="mt-12 text-24 font-semibold">{copy.total}</dt>
          <dd className="mt-12 text-24 font-semibold">{total}</dd>
        </dl>
        <PillButton
          disabled
          describedBy="checkout-note"
          className="mt-24 h-52 w-full bg-white text-18 font-medium text-[#070606] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {copy.checkout}
        </PillButton>
        <p id="checkout-note" className="mt-12 text-14 leading-copy">
          {copy.checkoutNote}
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-flex min-h-44 items-center text-16 underline underline-offset-4 hover:opacity-70"
        >
          {copy.keepShopping}
        </Link>
      </section>
    </div>
  );
}
