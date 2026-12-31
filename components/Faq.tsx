"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";

const { faq } = site.footer;

export function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="lg:w-419">
      <h2 className="text-20 leading-copy font-medium tracking-[0.06em] md:text-24">{faq.title}</h2>
      <ul className="mt-32 divide-y divide-rule text-16 font-medium text-grey-text md:text-18">
        {faq.items.map((item, i) => (
          <li key={item.question} className="py-4 first:pt-0 last:pb-0 md:py-16">
            <h3>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(open === i ? null : i)}
                className={`flex w-full items-center justify-between gap-16 text-left hover:text-green max-md:min-h-48 ${item.tight ? "tracking-[0.03em]" : "tracking-[0.06em]"}`}
              >
                {item.question}
                {/* Box fits the rotated arrow so it stays inside the column. */}
                <span className="flex size-18.75 shrink-0 items-center justify-center">
                  <Image
                    src={faq.arrow}
                    alt=""
                    width={13}
                    height={13}
                    className={`h-13.5 w-13 max-w-none transition-transform ${open === i ? "rotate-135" : "rotate-45"}`}
                  />
                </span>
              </button>
            </h3>
            <p
              id={`faq-${i}`}
              hidden={open !== i}
              className="pt-8 pb-8 text-16 font-normal md:pb-0"
            >
              {item.answer}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
