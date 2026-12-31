import Image from "next/image";
import { site } from "@/content/site";
import { AccentBlock } from "./AccentBlock";
import { PillButton } from "./PillButton";

const { benefits } = site;

export function BenefitsPanel() {
  return (
    <section
      id="benefits"
      data-panel
      className="relative mx-20 mt-80 rounded-32 bg-sage px-20 py-40 text-white md:mx-40 md:p-48 lg:mt-100 lg:mr-0 lg:ml-20 lg:flex lg:min-h-700 lg:w-1401 lg:justify-between lg:py-0 lg:pr-51 lg:pl-70"
    >
      <div className="lg:w-444 lg:pt-75">
        <h2 data-split className="text-30 leading-copy font-semibold md:text-36">
          {benefits.title}
        </h2>
        <div className="relative mt-32 ml-20 w-[calc(100%-40*var(--spacing))] max-w-400 lg:mt-66 lg:ml-0 lg:w-323">
          <AccentBlock
            className="top-24 -left-20 h-98 w-95 rounded-15 bg-yellow lg:-left-39"
            drift={22}
          />
          <div className="relative aspect-[323/374] w-full overflow-hidden rounded-30 lg:h-374">
            <Image
              src={benefits.largeImage.src}
              alt={benefits.largeImage.alt}
              width={2732}
              height={4096}
              sizes="(min-width: 768px) 400px, 80vw"
              data-zoom
              className="h-full w-full object-cover"
            />
          </div>
          <AccentBlock
            className="top-271 left-[calc(100%-20*var(--spacing))] h-53 w-64 rounded-15 bg-pink max-lg:-right-20 max-lg:left-auto"
            drift={-30}
          />
        </div>
      </div>

      {/* Soft shadow under the travelling can; HomeMotion fades it in on landing. */}
      <div
        aria-hidden
        data-can-shadow
        className="pointer-events-none absolute top-576 left-525 hidden h-34 w-220 rounded-[50%] bg-black/35 opacity-0 blur-[12px] lg:block"
      />

      <div className="mt-40 flex flex-col items-start gap-24 lg:mt-0 lg:w-520 lg:gap-30 lg:pt-74 lg:pb-32">
        <p data-reveal className="text-16 leading-copy md:text-18 lg:-mb-5 lg:w-502">
          {benefits.lead}
        </p>
        <div data-reveal="group" className="flex w-full gap-12 md:gap-24">
          {benefits.images.map((image) => (
            <div
              key={image.src}
              className="aspect-[222/250] w-0 flex-1 overflow-hidden rounded-24 md:rounded-30 lg:h-250 lg:w-222 lg:flex-none"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={4096}
                height={2732}
                sizes="(min-width: 1024px) 376px, 60vw"
                data-zoom
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
        <p data-reveal className="text-16 leading-copy md:text-18 lg:min-h-143">
          {benefits.text}
        </p>
        <PillButton
          href={benefits.cta.href}
          className="border border-white px-24 py-12 text-12 lg:h-39 lg:py-0 hover:bg-white hover:text-green"
        >
          {benefits.cta.label}
        </PillButton>
      </div>
    </section>
  );
}
