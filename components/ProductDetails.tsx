"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/content/products";
import { site } from "@/content/site";
import { store } from "@/content/store";
import { addToCart } from "@/lib/cart";
import { flyToCart } from "@/lib/flyToCart";
import { formatPrice } from "@/lib/price";
import { AccentBlock } from "./AccentBlock";
import { PillButton } from "./PillButton";
import { QuantityStepper } from "./QuantityStepper";
import { WishlistButton } from "./WishlistButton";

const copy = store.product;

export function ProductDetails({ product }: { product: Product }) {
  const [selected, setSelected] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const main = product.images[selected];

  return (
    <div className="mt-24 grid gap-40 lg:grid-cols-2 lg:gap-80">
      <div>
        <div className="relative">
          <AccentBlock className="-top-16 -right-16 h-98 w-95 rounded-15 bg-yellow" />
          <AccentBlock className="-bottom-16 -left-16 h-81 w-121 rounded-15 bg-pink" />
          <div className="relative overflow-hidden rounded-30 bg-tag-pill">
            <Image
              src={main.src}
              alt={main.alt}
              width={2732}
              height={4096}
              preload
              sizes="(min-width: 1024px) 900px, 150vw"
              className="aspect-[590/560] w-full object-cover"
            />
          </div>
        </div>
        <div role="group" aria-label={copy.imagesLabel} className="mt-32 flex flex-wrap gap-11">
          {product.images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              aria-label={`${copy.showImage} ${i + 1}: ${image.alt}`}
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
              className="overflow-hidden rounded-6 bg-tag-pill hover:opacity-80 aria-pressed:ring-2 aria-pressed:ring-green"
            >
              <Image
                src={image.src}
                alt=""
                width={2732}
                height={4096}
                sizes="120px"
                className="h-66 w-72 object-cover md:w-92"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="lg:pt-24">
        <h1 className="text-30 font-semibold tracking-[0.03em] md:text-36">{product.name}</h1>
        <p className="mt-12 text-64 leading-big font-semibold tracking-[0.01em] md:text-96">
          {formatPrice(product.price)}
        </p>
        <p className="mt-16 max-w-520 text-18 leading-copy text-grey-text">{product.description}</p>

        <p className="mt-32 text-16 font-medium">{copy.quantity}</p>
        <div className="mt-8 flex items-center gap-12 md:gap-16">
          <QuantityStepper name={product.name} value={quantity} onChange={setQuantity} />
          <PillButton
            onClick={(event) => {
              addToCart(product.slug, quantity);
              flyToCart(event.currentTarget);
              setAdded(true);
            }}
            className="h-52 bg-green px-20 text-16 md:min-w-170 md:px-28 md:text-18 font-medium text-white hover:opacity-85"
          >
            {copy.add}
          </PillButton>
          <WishlistButton
            icon={site.product.wishlistIcon}
            label={`${copy.wishlist} ${product.name}`}
            className="h-53.5 w-57"
          />
        </div>
        <p role="status" className="mt-16 min-h-44 text-16">
          {added && (
            <>
              {copy.added}{" "}
              <Link
                href={site.header.cartHref}
                className="font-medium underline underline-offset-4 hover:opacity-70"
              >
                {copy.viewCart}
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
