"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/content/products";
import { store } from "@/content/store";
import { addToCart } from "@/lib/cart";
import { flyToCart } from "@/lib/flyToCart";
import { formatPrice } from "@/lib/price";
import { AccentBlock } from "./AccentBlock";
import { PillButton } from "./PillButton";

const accents = [
  "bg-lime-2 -left-16 top-40",
  "bg-yellow -top-16 right-40",
  "bg-pink -right-16 bottom-40",
  "bg-lavender -left-16 top-40",
  "bg-lime-2 -top-16 left-40",
  "bg-yellow -right-16 bottom-40",
];

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const [added, setAdded] = useState(0);
  const href = `/shop/${product.slug}`;

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(0), 1600);
    return () => clearTimeout(timer);
  }, [added]);

  return (
    <article>
      <div className="relative">
        <AccentBlock className={`h-81 w-95 rounded-15 ${accents[index % accents.length]}`} />
        <Link href={href} className="group relative block overflow-hidden rounded-30 bg-tag-pill">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            width={2732}
            height={4096}
            sizes="(min-width: 1024px) 660px, (min-width: 768px) 50vw, 100vw"
            className="aspect-[396/400] w-full object-cover transition-transform duration-200 group-hover:scale-103"
          />
        </Link>
      </div>
      <h2 className="mt-20 text-24 font-semibold">
        <Link href={href} className="hover:opacity-70 max-md:-my-9 max-md:inline-block max-md:py-9">
          {product.name}
        </Link>
      </h2>
      <div className="mt-12 flex items-center justify-between gap-16">
        <p className="text-32 font-semibold">{formatPrice(product.price)}</p>
        <PillButton
          onClick={(event) => {
            addToCart(product.slug);
            flyToCart(event.currentTarget);
            setAdded((n) => n + 1);
          }}
          className="h-44 min-w-134 border border-[#1d1d1d] px-20 text-16 font-medium text-black hover:bg-[#1d1d1d] hover:text-white"
        >
          <span aria-live="polite">{added ? store.shop.added : store.shop.add}</span>
          <span className="sr-only">: {product.name}</span>
        </PillButton>
      </div>
    </article>
  );
}
