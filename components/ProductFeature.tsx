"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/content/site";
import { addToCart } from "@/lib/cart";
import { flyToCart } from "@/lib/flyToCart";
import { AccentBlock } from "./AccentBlock";
import { Lines } from "./Lines";
import { OutlineText } from "./OutlineText";
import { PillButton } from "./PillButton";
import { WishlistButton } from "./WishlistButton";

const { product } = site;

export function ProductFeature() {
  // null shows the main cut-out image; pressing the active thumbnail returns to it.
  const [selected, setSelected] = useState<number | null>(null);
  const [changed, setChanged] = useState(false);
  const thumb = selected === null ? null : product.thumbnails[selected];

  return (
    <section
      id="product"
      className="relative mt-80 scroll-mt-24 px-20 pt-[18cqw] md:px-40 lg:mt-244 lg:min-h-761 lg:px-90 lg:pt-20"
    >
      <OutlineText
        slide={110}
        className="top-0 left-20 text-[11cqw] lg:left-943 lg:text-[calc(131*var(--spacing))]"
      >
        {product.outlineTop}
      </OutlineText>
      <OutlineText
        slide={-110}
        className="top-0 right-20 text-[11cqw] lg:top-151 lg:right-auto lg:left-0 lg:text-[calc(139*var(--spacing))]"
      >
        {product.outlineBottom}
      </OutlineText>
      <AccentBlock
        className="top-543 left-1350 hidden h-81 w-95 rounded-15 bg-yellow lg:block"
        drift={60}
      />

      <h2
        data-split
        className="relative text-30 leading-copy font-medium md:text-36 lg:ml-297 lg:h-173 lg:w-559 lg:whitespace-nowrap"
      >
        <Lines text={product.title} breakClass="max-md:hidden" />
      </h2>

      <div className="relative lg:grid lg:grid-cols-[calc(640*var(--spacing))_calc(620*var(--spacing))] lg:grid-rows-[auto_1fr]">
        <p
          data-reveal
          className="mt-16 text-16 leading-copy font-medium text-grey-text capitalize md:text-18 lg:col-start-2 lg:mt-0 lg:min-h-176 lg:pb-16"
        >
          {product.text}
        </p>

        <div className="relative mx-auto mt-32 w-full max-w-588 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-88 lg:ml-107 lg:w-588 lg:max-w-none">
          <AccentBlock className="top-[50%] left-[15%] h-63 w-72 rounded-15 bg-lime-2" drift={40} />
          <div data-settle="-7">
            <Image
              key={(thumb ?? product.image).src}
              loading={changed ? "eager" : "lazy"}
              src={(thumb ?? product.image).src}
              alt={(thumb ?? product.image).alt}
              width={2732}
              height={4096}
              sizes="(min-width: 640px) 720px, 110vw"
              className={`relative aspect-[588/480] w-full object-cover lg:h-480 ${thumb ? "rounded-30 lg:w-500" : ""} ${changed ? "swap-in" : ""}`}
            />
          </div>
        </div>

        <div
          data-reveal="group"
          className="relative mt-24 lg:col-start-2 lg:row-start-2 lg:mt-0 lg:w-361"
        >
          <h3 className="flex min-h-49 items-center text-24 font-semibold tracking-[0.09em] whitespace-nowrap max-md:text-20">
            <Link href={`/shop/${product.slug}`} className="hover:opacity-70 max-md:py-10">
              {product.name}
            </Link>
          </h3>
          <p className="mt-4 text-64 leading-big font-semibold tracking-[0.01em] md:text-96">
            {product.price}
          </p>
          <div className="mt-16 flex items-center gap-24.5">
            <PillButton
              onClick={(event) => {
                addToCart(product.slug);
                flyToCart(event.currentTarget);
              }}
              className="h-52 w-170 border-[1.53px] border-[#1d1d1d] text-18 font-medium text-black hover:bg-[#1d1d1d] hover:text-white"
            >
              {product.cta}
            </PillButton>
            <WishlistButton
              icon={product.wishlistIcon}
              label={product.wishlistLabel}
              className="h-53.5 w-57"
            />
          </div>
          <div role="group" aria-label={product.thumbnailsLabel} className="mt-40 flex gap-11">
            {product.thumbnails.map((image, i) => (
              <button
                key={image.src}
                type="button"
                aria-label={`${product.thumbnailAction} ${i + 1}: ${image.alt}`}
                aria-pressed={selected === i}
                onClick={() => {
                  setSelected(selected === i ? null : i);
                  setChanged(true);
                }}
                className="rounded-6 hover:opacity-80 aria-pressed:ring-2 aria-pressed:ring-green"
              >
                <Image
                  src={image.src}
                  alt=""
                  width={2732}
                  height={4096}
                  sizes="100px"
                  className="h-66 w-92 rounded-6 object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
