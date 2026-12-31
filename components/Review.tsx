"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";
import { CircleIconButton } from "./CircleIconButton";

const { review } = site;

export function Review() {
  const [index, setIndex] = useState(0);
  const total = review.reviews.length;
  const current = review.reviews[index];
  const step = (by: number) => setIndex((i) => (i + by + total) % total);
  const arrow = (
    <Image src={review.arrow} alt="" width={17} height={17} className="h-17.5 w-17 rotate-45" />
  );
  const button = "size-72 border border-black/50";

  return (
    <section
      id="review"
      className="relative z-10 mt-64 flex scroll-mt-24 flex-col gap-40 px-20 md:flex-row md:items-end md:gap-64 md:px-40 lg:mt-28 lg:min-h-334 lg:gap-112 lg:pr-0 lg:pl-297"
    >
      <div data-reveal className="shrink-0 md:w-188">
        <h2 className="text-18 leading-copy font-medium">{review.title}</h2>
        <div className="mt-24 flex gap-24 lg:mt-40">
          <CircleIconButton
            label={review.previousLabel}
            disabled={total < 2}
            onClick={() => step(-1)}
            className={`${button} rotate-180`}
          >
            {arrow}
          </CircleIconButton>
          <CircleIconButton
            label={review.nextLabel}
            disabled={total < 2}
            onClick={() => step(1)}
            className={button}
          >
            {arrow}
          </CircleIconButton>
        </div>
      </div>

      <figure data-reveal className="max-md:order-first lg:w-546" aria-live="polite">
        <div aria-hidden className="h-120 w-fit rotate-180 text-128 font-medium lg:h-159">
          “
        </div>
        <blockquote className="font-body text-18 leading-body font-medium md:text-20">
          {current.quote}
        </blockquote>
        <figcaption className="mt-33 flex items-center gap-24">
          <div className="relative size-67 shrink-0 overflow-hidden rounded-full">
            <Image
              src={current.avatar.src}
              alt={current.avatar.alt}
              width={352}
              height={528}
              sizes="70px"
              className="absolute -top-4 -left-1.25 h-104.25 w-69.5 max-w-none"
            />
          </div>
          <div className="flex flex-col gap-4 font-body">
            <span className="text-20 leading-body font-medium md:text-24">{current.name}</span>
            <span className="text-16 leading-body text-grey-role">{current.role}</span>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
