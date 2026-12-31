"use client";

import Image from "next/image";
import { site } from "@/content/site";
import { addToCart } from "@/lib/cart";
import { flyToCart } from "@/lib/flyToCart";
import { AccentBlock } from "./AccentBlock";
import { PillButton } from "./PillButton";

const { promo } = site;

export function PromoBanner() {
  return (
    <section
      data-reveal
      className="relative mx-20 mt-80 overflow-hidden rounded-24 bg-sage-promo text-white md:mx-40 lg:mx-0 lg:mt-78 lg:ml-23 lg:h-439 lg:w-1394"
    >
      <div className="relative z-10 flex flex-col gap-16 px-20 pt-40 md:px-48 lg:w-625 lg:pt-69 lg:pr-0 lg:pl-67">
        <p className="text-18 font-medium tracking-[0.06em]">{promo.eyebrow}</p>
        <h2 data-split className="text-30 leading-copy font-semibold md:text-36 lg:w-444">
          {promo.title}
        </h2>
        <p className="text-16 tracking-[0.06em]">{promo.text}</p>
        <PillButton
          onClick={(event) => {
            addToCart(site.product.slug);
            flyToCart(event.currentTarget);
          }}
          className="mt-16 h-40 w-134 self-start bg-white text-12 font-medium text-[#070606] hover:bg-white/80"
        >
          {promo.cta}
        </PillButton>
      </div>

      {/* Same artwork at every size; on small screens it is scaled and centred under the text. */}
      <div className="max-lg:relative max-lg:h-414 max-lg:[--spacing:min(1px,100cqw/620)]">
        <div className="absolute -top-25 left-[calc(50%-1040*var(--spacing))] h-439 w-1394 lg:top-0 lg:left-0">
          <AccentBlock className="top-139 left-814 h-81 w-95 rounded-15 bg-yellow" drift={30} />
          <AccentBlock className="top-247 left-1206 h-81 w-121 rounded-15 bg-pink-2" drift={-36} />
          <div data-settle="9" className="absolute top-25 left-660 h-559 w-796">
            <Image
              src={promo.image.src}
              alt={promo.image.alt}
              width={4096}
              height={2732}
              sizes="(min-width: 640px) 840px, 135vw"
              className="h-full w-full max-w-none object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
